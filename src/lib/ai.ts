export async function generateSummary(title: string, body: string): Promise<string> {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  
  if (!apiKey) {
    console.error("❌ AI Error: GOOGLE_AI_API_KEY is not defined in .env.local");
    return "Error: API Key missing. Please add GOOGLE_AI_API_KEY to your .env.local file.";
  }

  // List of models to try in order of preference
  const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];
  
  for (const modelName of models) {
    try {
      console.log(`🤖 Attempting AI Summary with model: ${modelName}...`);
      
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Summarize this blog post in ~150 words. Focus on the main argument and key takeaways.
                
                Title: ${title}
                Content: ${body}
                
                Summary:`
              }]
            }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 400 }
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.candidates?.[0]?.content?.parts?.[0]?.text) {
        const text = data.candidates[0].content.parts[0].text.trim();
        console.log(`✅ AI Summary successfully generated using ${modelName}`);
        return text;
      } else {
        console.warn(`⚠️ Model ${modelName} failed or returned empty. Error:`, JSON.stringify(data));
        // Continue to next model
      }
    } catch (err) {
      console.error(`❌ Fetch error for model ${modelName}:`, err);
      // Continue to next model
    }
  }

  return "Error: AI generation failed after multiple attempts. Please check your API key and quota in Google AI Studio.";
}
