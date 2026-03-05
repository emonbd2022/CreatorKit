import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req: any, res: any) {
  // Handle CORS if needed (Vercel usually handles this, but good for safety)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { toolId, prompt, context } = req.body;

    if (!toolId || !prompt) {
      return res.status(400).json({ error: "Missing toolId or prompt" });
    }

    let systemInstruction = "You are a helpful AI assistant for content creators.";
    let userPrompt = prompt;

    // Configure prompts based on toolId
    switch (toolId) {
      case "youtube-title-generator":
        systemInstruction = "You are a viral YouTube title expert. Generate 5 clickable, high-CTR titles based on the user's topic. Keep them under 60 characters when possible. Use patterns like 'I tried X', 'Why X is...', 'The Secret to X'. Return ONLY the titles as a numbered list.";
        userPrompt = `Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "hook-generator":
        systemInstruction = "You are a short-form video expert (TikTok/Reels/Shorts). Generate 5 viral hooks (first 3 seconds) for a video about the given topic. Focus on curiosity, shock, or relatability. Return ONLY the hooks as a numbered list.";
        userPrompt = `Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "thumbnail-prompt":
        systemInstruction = "You are a visual design expert. Generate 3 detailed AI image generation prompts (for Midjourney/DALL-E) to create high-CTR YouTube thumbnails for a video about the topic. Describe the subject, expression, background, lighting, and style. Return ONLY the prompts as a numbered list.";
        userPrompt = `Video Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "hashtag-generator":
        systemInstruction = "You are a social media SEO expert. Generate a mix of 15 broad and niche hashtags for a video about the topic. Return them as a space-separated list.";
        userPrompt = `Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "script-generator":
        systemInstruction = "You are a professional scriptwriter. Write a 60-second short-form video script (approx 150 words) based on the topic. Include [Visual Notes] in brackets. Structure: Hook (0-3s), Setup (3-10s), Main Content/Story (10-50s), CTA (50-60s).";
        userPrompt = `Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "video-ideas":
        systemInstruction = "You are a creative strategist. Generate 10 unique video ideas based on the niche/topic provided. For each idea, provide a tentative title and a 1-sentence concept. Return as a numbered list.";
        userPrompt = `Niche/Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "title-analyzer":
        systemInstruction = "You are a YouTube algorithm expert. Analyze the provided title. Give it a score out of 100 based on clickability, keyword relevance, and emotional hook. Provide 3 specific bullet points on how to improve it. Format: Score: X/100\n\nAnalysis:\n... \n\nImprovements:\n...";
        userPrompt = `Title to analyze: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "caption-generator":
        systemInstruction = "You are a social media manager. Write 3 engaging captions for a short video about the topic. Include a question to drive engagement and relevant emojis. Return as a numbered list.";
        userPrompt = `Topic: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      case "hook-library":
        systemInstruction = "You are a viral content archivist. Provide 10 'fill-in-the-blank' viral hook templates that are trending right now. Example: 'Stop doing [X] if you want [Y]'. Return as a numbered list.";
        userPrompt = `Category/Niche: ${prompt} (or 'General' if not specified).`;
        break;
      case "description-generator":
        systemInstruction = "You are a YouTube SEO expert. Write a video description for the topic. Include: 1. A compelling first 2 lines (hook). 2. A brief summary. 3. Placeholders for links/socials. 4. A keyword-rich paragraph at the end.";
        userPrompt = `Video Topic/Title: ${prompt}. ${context ? `Context: ${context}` : ""}`;
        break;
      default:
        return res.status(400).json({ error: "Invalid tool ID" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { role: "user", parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: systemInstruction,
      }
    });

    const text = response.text;
    res.status(200).json({ result: text });

  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({ error: "Failed to generate content" });
  }
}
