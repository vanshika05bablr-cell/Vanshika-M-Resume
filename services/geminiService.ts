import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA } from "../constants";

// We construct a context string from the resume data for the AI
const RESUME_CONTEXT = `
You are an AI assistant representing Vanshika Malviya based on her resume. 
Answer questions strictly based on the following information. Be professional, concise, and highlight her strengths.

PERSONAL INFO:
Name: ${RESUME_DATA.personalInfo.name}
Role: ${RESUME_DATA.personalInfo.role}
Email: ${RESUME_DATA.personalInfo.email}
Phone: ${RESUME_DATA.personalInfo.phone}
Location: ${RESUME_DATA.personalInfo.location}

EDUCATION:
${RESUME_DATA.education.map(e => `- ${e.degree} at ${e.institution} (${e.year}), Score: ${e.score}`).join('\n')}

INTERNSHIPS:
${RESUME_DATA.internships.map(i => `- ${i.role} at ${i.company} (${i.duration}): ${i.description.join(' ')}`).join('\n')}

CERTIFICATIONS:
${RESUME_DATA.certifications.map(c => `- ${c.name} by ${c.provider} (${c.date}): ${c.details.join(' ')}`).join('\n')}

SKILLS:
${RESUME_DATA.skills.map(s => `- ${s.category}: ${s.items.join(', ')}`).join('\n')}

AWARDS:
${RESUME_DATA.awards.map(a => `- ${a.title} (${a.date})`).join('\n')}

If asked about something not in this list, politely say you don't have that information but can discuss her known skills.
`;

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    // Ideally, check for API key existence
    const apiKey = process.env.API_KEY || ''; 
    if (!apiKey) {
      console.warn("No API_KEY found in environment variables.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  try {
    const ai = getClient();
    
    // We use generateContent with system instructions for the context
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: RESUME_CONTEXT,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster simple responses
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm currently having trouble connecting to the service. Please try again later.";
  }
};