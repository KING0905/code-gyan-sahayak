import Groq from 'groq-sdk';

// Function to get API key from localStorage
const getApiKey = (): string => {
  const savedKey = localStorage.getItem('groq-api-key');
  if (!savedKey) {
    throw new Error('API key not found. Please add your Groq API key in Settings.');
  }
  return savedKey;
};

export const explainCode = async (
  code: string,
  language: string,
  difficulty: string,
  outputLanguage: string,
  stdin?: string
): Promise<string> => {
  try {
    const apiKey = getApiKey();
    const groq = new Groq({
      apiKey,
      dangerouslyAllowBrowser: true
    });

    const prompt = createPrompt(code, language, difficulty, outputLanguage, stdin);
    
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are an expert programming instructor who explains code in ${outputLanguage}. You provide clear, comprehensive explanations suitable for ${difficulty} level programmers.`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.3,
      max_tokens: 2000,
    });

    return chatCompletion.choices[0]?.message?.content || 'Unable to generate explanation.';
  } catch (error) {
    console.error('Groq API Error:', error);
    throw new Error('Failed to explain code. Please check your API key and try again.');
  }
};

export const generateExplanation = async (
  code: string,
  language: string,
  difficulty: string,
  outputLanguage: string
): Promise<string> => {
  try {
    const apiKey = getApiKey();
    const groq = new Groq({
      apiKey,
      dangerouslyAllowBrowser: true
    });

    const prompt = createExplanationPrompt(code, language, difficulty, outputLanguage);

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: outputLanguage === 'Hindi'
            ? 'आप एक अनुभवी प्रोग्रामिंग प्रशिक्षक हैं। सरल, क्रमांकित बिंदुओं (1., 2., 3., ...) में समझाएं। Markdown, * या अतिरिक्त सजावट का उपयोग न करें।'
            : 'You are an expert programming instructor. Respond with a clear numbered list (1., 2., 3., ...). Do not use Markdown or asterisks (*).'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.3,
      max_tokens: 2000,
    });

    return chatCompletion.choices[0]?.message?.content || 'Unable to generate explanation.';
  } catch (error) {
    console.error('Groq API Error:', error);
    throw new Error('Failed to generate explanation.');
  }
};

export type ExamQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  code?: string;
};

export const generateExam = async (
  language: string,
  numQuestions: number = 5
): Promise<ExamQuestion[]> => {
  try {
    console.log('Starting exam generation for:', language, 'with', numQuestions, 'questions');
    
    const apiKey = getApiKey();
    const groq = new Groq({
      apiKey,
      dangerouslyAllowBrowser: true
    });

    const prompt = `You are an expert ${language} instructor. Create ${numQuestions} multiple-choice programming questions focused on real ${language} coding problems (syntax, output prediction, debugging, APIs, data structures). Return STRICT JSON only with this TypeScript type:

type ExamQuestion = { question: string; options: string[]; correctIndex: number; explanation: string; code?: string }

Rules:
- JSON array only, no markdown, no prose
- 4 options per question
- correctIndex is 0..3
- For EACH question, provide a short ${language} code snippet (3–10 lines) in the 'code' field that the student must read to answer. Do NOT include code in 'question'.
- Keep 'explanation' one or two lines, concise
- Avoid controversial or unsafe topics.
`;

    console.log('Sending request to Groq API...');
    console.log('Using prompt:', prompt);
    
    // Add timeout to handle slow responses
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Request timeout - API is responding slowly')), 30000); // 30 second timeout
    });
    
    const apiPromise = groq.chat.completions.create({
      messages: [
        { role: 'system', content: 'Return ONLY valid JSON. No markdown. No comments.' },
        { role: 'user', content: prompt }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.5,
      max_tokens: 2000,
    });
    
    console.log('API request sent, waiting for response...');
    const chatCompletion = await Promise.race([apiPromise, timeoutPromise]) as any;
    console.log('Full API response received:', chatCompletion);

    if (!chatCompletion || !chatCompletion.choices || !chatCompletion.choices[0]) {
      console.error('Invalid API response structure:', chatCompletion);
      throw new Error('Invalid API response structure');
    }

    const content = chatCompletion.choices[0]?.message?.content || '[]';
    console.log('Raw API response content:', content);
    
    if (!content || content === '[]') {
      console.error('Empty or invalid content received');
      throw new Error('Empty content received from API');
    }
    
    // Attempt strict parse, then mild cleanup if needed
    try {
      const parsed = JSON.parse(content);
      console.log('Successfully parsed questions:', parsed);
      
      // Validate the parsed data
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Parsed data is not a valid array or is empty');
      }
      
      // Validate each question
      for (let i = 0; i < parsed.length; i++) {
        const q = parsed[i];
        if (!q.question || !q.options || !Array.isArray(q.options) || q.options.length !== 4 || 
            typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3 || 
            !q.explanation) {
          console.error(`Invalid question structure at index ${i}:`, q);
          throw new Error(`Invalid question structure at index ${i}`);
        }
      }
      
      return parsed as ExamQuestion[];
    } catch (parseError) {
      console.log('JSON parse failed, attempting cleanup...', parseError);
      const cleaned = content.trim().replace(/^```json\n?|\n?```$/g, '');
      console.log('Cleaned content:', cleaned);
      
      if (!cleaned || cleaned === '[]') {
        throw new Error('Content is empty after cleanup');
      }
      
      try {
        const parsed = JSON.parse(cleaned);
        console.log('Successfully parsed after cleanup:', parsed);
        
        // Validate the parsed data after cleanup
        if (!Array.isArray(parsed) || parsed.length === 0) {
          throw new Error('Parsed data after cleanup is not a valid array or is empty');
        }
        
        return parsed as ExamQuestion[];
      } catch (cleanupError) {
        console.error('JSON parse failed even after cleanup:', cleanupError);
        console.error('Final content that failed to parse:', cleaned);
        throw new Error(`Failed to parse JSON even after cleanup: ${cleanupError.message}`);
      }
    }
  } catch (error) {
    console.error('Groq Exam Error:', error);
    
    // Try fallback to sample questions if API fails completely
    console.log('API failed, trying fallback sample questions...');
    try {
      const fallbackQuestions = generateFallbackQuestions(language, numQuestions);
      console.log('Using fallback questions:', fallbackQuestions);
      return fallbackQuestions;
    } catch (fallbackError) {
      console.error('Fallback also failed:', fallbackError);
      if (error.message.includes('timeout')) {
        throw new Error('Request timeout - API is responding slowly. Please try again.');
      } else if (error.message.includes('Invalid API response structure')) {
        throw new Error('API returned an invalid response structure. Please try again.');
      } else if (error.message.includes('Empty content')) {
        throw new Error('API returned empty content. Please try again.');
      } else if (error.message.includes('Invalid question structure')) {
        throw new Error('API returned invalid question format. Please try again.');
      } else if (error.message.includes('Failed to parse JSON')) {
        throw new Error('API returned invalid JSON format. Please try again.');
      } else {
        throw new Error(`Failed to generate exam questions: ${error.message}`);
      }
    }
  }
};

// Fallback function to generate sample questions when API fails
const generateFallbackQuestions = (language: string, numQuestions: number): ExamQuestion[] => {
  const questions: ExamQuestion[] = [];
  
  for (let i = 0; i < numQuestions; i++) {
    const questionNumber = i + 1;
    questions.push({
      question: `Sample ${language} Question ${questionNumber}`,
      options: [
        `Option A for question ${questionNumber}`,
        `Option B for question ${questionNumber}`,
        `Option C for question ${questionNumber}`,
        `Option D for question ${questionNumber}`
      ],
      correctIndex: i % 4, // Rotate through options
      explanation: `This is a sample question for ${language}. The API was unavailable, so this is a placeholder.`,
      code: `// Sample ${language} code for question ${questionNumber}\nconsole.log("Hello, ${language}!");\n// This is placeholder code`
    });
  }
  
  return questions;
};

// Test function to verify API connectivity
export const testGroqAPI = async (): Promise<boolean> => {
  try {
    console.log('Testing Groq API connectivity...');
    console.log('API Key (first 10 chars):', getApiKey().substring(0, 10) + '...');
    
    // Check if we're in a browser environment
    if (typeof window === 'undefined') {
      console.log('❌ Not in browser environment');
      return false;
    }
    
    // Check network connectivity
    if (!navigator.onLine) {
      console.log('❌ Browser is offline');
      return false;
    }
    
    console.log('✅ Browser environment and network connectivity OK');
    
    const groq = new Groq({
      apiKey: getApiKey(),
      dangerouslyAllowBrowser: true
    });

    console.log('✅ Groq client created successfully');
    console.log('Sending test request...');

    const response = await groq.chat.completions.create({
      messages: [
        { role: 'user', content: 'Say "Hello" and nothing else.' }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0,
      max_tokens: 10,
    });

    console.log('✅ Test request completed successfully');
    console.log('Full test response:', response);

    const content = response.choices[0]?.message?.content;
    console.log('API test response content:', content);
    
    if (content && content.toLowerCase().includes('hello')) {
      console.log('✅ Groq API is working correctly');
      return true;
    } else {
      console.log('❌ Groq API response is unexpected:', content);
      return false;
    }
  } catch (error: any) {
    console.error('❌ Groq API test failed:', error);
    
    // Provide more specific error information
    if (error.message) {
      if (error.message.includes('CORS')) {
        console.error('CORS error detected - this might be a browser security issue');
      } else if (error.message.includes('network')) {
        console.error('Network error detected - check your internet connection');
      } else if (error.message.includes('unauthorized') || error.message.includes('401')) {
        console.error('Authentication error - API key might be invalid or expired');
      } else if (error.message.includes('rate limit')) {
        console.error('Rate limit exceeded - try again later');
      }
    }
    
    return false;
  }
};

const createPrompt = (
  code: string,
  language: string,
  difficulty: string,
  outputLanguage: string,
  stdin?: string
): string => {
  const languageInstruction = outputLanguage === 'Hindi' 
    ? 'निम्नलिखित कोड का चलने पर जो आउटपुट आता है केवल वही लौटाएँ। कोई व्याख्या, नोट्स, Markdown, शीर्षक या अतिरिक्त पाठ न जोड़ें। यदि आउटपुट कई पंक्तियों का है, तो ज्यों का त्यों लिखें।'
    : 'Return ONLY the program output produced by running the code. Do not include any explanations, notes, Markdown, headings, or extra text. If the output spans multiple lines, return it verbatim.';

  const difficultyContext = {
    'Beginner': outputLanguage === 'Hindi' 
      ? 'शुरुआती लोगों के लिए बहुत आसान भाषा में समझाएं। तकनीकी शब्दों का अर्थ भी बताएं।'
      : 'Explain in very simple terms for beginners. Define technical terms clearly.',
    'Intermediate': outputLanguage === 'Hindi'
      ? 'मध्यम स्तर के प्रोग्रामर के लिए समझाएं। कुछ तकनीकी विवरण शामिल करें।'
      : 'Explain for intermediate programmers. Include some technical details.',
    'Advanced': outputLanguage === 'Hindi'
      ? 'उन्नत प्रोग्रामर के लिए समझाएं। गहरी तकनीकी जानकारी और best practices शामिल करें।'
      : 'Explain for advanced programmers. Include deep technical insights and best practices.'
  };

  return `${languageInstruction}

Analyze this ${language} code and determine what it would print/output when executed. Ignore ${difficulty} level and just compute the result.

Code:
\`\`\`${language.toLowerCase()}
${code}
\`\`\`

${stdin ? `${outputLanguage === 'Hindi' ? 'इनपुट (stdin):' : 'Input (stdin):'}\n\n\`\`\`\n${stdin}\n\`\`\`\n` : ''}

${outputLanguage === 'Hindi' ? `
केवल आउटपुट लौटाएँ।
` : `
Return only the raw output.
`}`;
};

const createExplanationPrompt = (
  code: string,
  language: string,
  difficulty: string,
  outputLanguage: string
): string => {
  const languageInstruction = outputLanguage === 'Hindi' 
    ? 'हिंदी में संक्षेप और आसान क्रमांकित बिंदुओं में समझाएं। Markdown या * का उपयोग न करें।'
    : 'Explain in concise, easy-to-understand numbered points. Do NOT use Markdown or asterisks (*).';

  const difficultyContext = {
    'Beginner': outputLanguage === 'Hindi' 
      ? 'शुरुआती के लिए सरल भाषा रखें।'
      : 'Keep it simple for beginners.',
    'Intermediate': outputLanguage === 'Hindi'
      ? 'मध्यम स्तर के लिए उपयुक्त तकनीकी बिंदु जोड़ें।'
      : 'Add appropriate technical details for intermediate level.',
    'Advanced': outputLanguage === 'Hindi'
      ? 'उन्नत स्तर के लिए गहराई और बेस्ट प्रैक्टिसेज शामिल करें।'
      : 'Include depth and best practices for advanced readers.'
  };

  return `${languageInstruction}

Explain the following ${language} code in ${difficulty} friendly terms as a numbered list only.

${difficultyContext[difficulty as keyof typeof difficultyContext]}

Code:\n\n\`\`\`${language.toLowerCase()}\n${code}\n\`\`\``;
};

// Add global type declarations for speech recognition
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}