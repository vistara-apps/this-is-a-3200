import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateStartupIdeas(industry = '', interests = []) {
  try {
    const prompt = `Generate 3 innovative startup ideas${industry ? ` in the ${industry} industry` : ''}${interests.length ? ` related to ${interests.join(', ')}` : ''}. 

For each idea, provide:
1. A compelling title
2. A detailed description (2-3 sentences)
3. Target market
4. Key features (3-4 bullet points)
5. Market validation score (1-100)
6. Potential market size

Format as JSON array.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert startup advisor and market researcher. Generate innovative, viable startup ideas with detailed market insights."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000
    });

    const response = completion.choices[0].message.content;
    return JSON.parse(response);
    
  } catch (error) {
    console.error('Error generating ideas with AI:', error);
    throw error;
  }
}

export async function generateBusinessCanvas(ideaDescription) {
  try {
    const prompt = `Create a lean business model canvas for this startup idea: "${ideaDescription}"

Provide a JSON object with these fields:
- valueProposition
- customerSegments  
- channels
- revenueStreams
- keyResources
- keyPartners
- costStructure
- keyActivities
- customerRelationships`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a business strategy expert. Create detailed, actionable business model canvases."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const response = completion.choices[0].message.content;
    return JSON.parse(response);
    
  } catch (error) {
    console.error('Error generating business canvas:', error);
    throw error;
  }
}