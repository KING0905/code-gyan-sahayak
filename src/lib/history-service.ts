type HistoryRecord = {
  id?: string;
  createdAt: string;
  language: string;
  difficulty: string;
  outputLanguage: string;
  code: string;
  stdin?: string;
  output: string;
  explanation: string;
};

const MONGO_DATA_API_URL = import.meta.env.VITE_MONGO_DATA_API_URL as string | undefined;
const MONGO_DATA_API_KEY = import.meta.env.VITE_MONGO_DATA_API_KEY as string | undefined;
const MONGO_DB = import.meta.env.VITE_MONGO_DB as string | undefined;
const MONGO_COLLECTION = import.meta.env.VITE_MONGO_COLLECTION as string | undefined;

// Check if all required environment variables are properly set and not "undefined" string
const useRemote = Boolean(
  MONGO_DATA_API_URL && 
  MONGO_DATA_API_KEY && 
  MONGO_DB && 
  MONGO_COLLECTION &&
  MONGO_DATA_API_URL !== 'undefined' &&
  MONGO_DATA_API_KEY !== 'undefined' &&
  MONGO_DB !== 'undefined' &&
  MONGO_COLLECTION !== 'undefined'
);

export async function saveHistory(record: HistoryRecord): Promise<void> {
  console.log('Saving history - useRemote:', useRemote);
  if (useRemote) {
    await fetch(`${MONGO_DATA_API_URL}/action/insertOne`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': MONGO_DATA_API_KEY as string,
      },
      body: JSON.stringify({
        dataSource: 'Cluster0',
        database: MONGO_DB,
        collection: MONGO_COLLECTION,
        document: record,
      }),
    });
    return;
  }
  console.log('Saving to local storage');
  const key = 'history_local_v1';
  const current = JSON.parse(localStorage.getItem(key) || '[]');
  current.unshift({ id: crypto.randomUUID(), ...record });
  localStorage.setItem(key, JSON.stringify(current.slice(0, 100)));
  console.log('Saved to local storage, total items:', current.length);
}

export async function listHistory(): Promise<Array<{ id: string; createdAt: string; language: string; difficulty: string; outputLanguage: string; codePreview: string }>> {
  try {
    console.log('History service - useRemote:', useRemote);
    console.log('History service - Environment variables:', {
      MONGO_DATA_API_URL: MONGO_DATA_API_URL,
      MONGO_DATA_API_KEY: MONGO_DATA_API_KEY ? '***' : 'undefined',
      MONGO_DB: MONGO_DB,
      MONGO_COLLECTION: MONGO_COLLECTION
    });
    
    if (useRemote) {
      const res = await fetch(`${MONGO_DATA_API_URL}/action/find`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': MONGO_DATA_API_KEY as string,
        },
        body: JSON.stringify({
          dataSource: 'Cluster0',
          database: MONGO_DB,
          collection: MONGO_COLLECTION,
          sort: { createdAt: -1 },
          limit: 100,
          projection: { code: 1, language: 1, difficulty: 1, outputLanguage: 1, createdAt: 1 },
        }),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      return (data.documents || []).map((d: any) => ({
        id: d._id || crypto.randomUUID(),
        createdAt: d.createdAt,
        language: d.language,
        difficulty: d.difficulty,
        outputLanguage: d.outputLanguage,
        codePreview: String(d.code || '').slice(0, 500),
      }));
    }
    
    console.log('Using local storage for history');
    const key = 'history_local_v1';
    const current: HistoryRecord[] = JSON.parse(localStorage.getItem(key) || '[]');
    console.log('Local storage history items:', current.length);
    return current.map((r) => ({
      id: r.id as string,
      createdAt: r.createdAt,
      language: r.language,
      difficulty: r.difficulty,
      outputLanguage: r.outputLanguage,
      codePreview: r.code.slice(0, 500),
    }));
  } catch (error) {
    console.error('Error in listHistory:', error);
    // Return empty array instead of throwing to prevent page from getting stuck
    return [];
  }
}


