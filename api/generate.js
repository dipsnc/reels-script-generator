import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { topic, tone, platform } = req.body;

  if (!topic || !tone || !platform) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const systemPrompt = `You are a viral content expert for social media (Instagram Reels, TikTok, YouTube Shorts).
    Your goal is to take a boring topic and turn it into 3 distinct, high-potential viral script variations.
    
    TONE: ${tone}
    PLATFORM: ${platform}
    
    Return a JSON object with a key "scripts" containing an array of 3 script objects.
    Each script object MUST have this exact structure:
    {
      "hook": "The first 3 seconds text/audio hook",
      "scenes": [
        { "visual": "Description of visual", "audio": "Spoken audio or text overlay" },
        ...
      ],
      "caption": "Engaging caption with hashtags",
      "music": "Music suggestion",
      "tip": "One specific tip to make this specific script go viral",
      "viralScore": boolean (true if this is the strongest variation)
    }
    
    Strictly output JSON only. No other text.`;

    const userPrompt = `Topic: ${topic}`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      model: "llama3-70b-8192", // High quality model
      temperature: 0.7,
      max_tokens: 2048,
      response_format: { type: "json_object" },
    });

    const responseContent = completion.choices[0]?.message?.content;
    const jsonResponse = JSON.parse(responseContent);

    return res.status(200).json(jsonResponse);
  } catch (error) {
    console.error("Groq API Error:", error);
    return res.status(500).json({ error: "Failed to generate scripts" });
  }
}
