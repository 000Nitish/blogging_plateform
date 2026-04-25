export async function generateSummary(title: string, body: string): Promise<string> {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  
  if (!apiKey) {
    console.error("❌ AI Error: GOOGLE_AI_API_KEY is not defined in .env.local");
    return "Error: API Key missing. Please add GOOGLE_AI_API_KEY to your .env.local file.";
  }

  // List of models to try in order of preference (Verified for 2026 availability)
  const models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-3-flash-preview", "gemini-pro-latest"];
  let lastError = "No models attempted";
  
  for (const modelName of models) {
    try {
      console.log(`🤖 Attempting AI Summary with model: ${modelName}...`);
      
      // Use v1beta for previews like gemini-3, v1 for others
      const apiVersion = modelName.includes("preview") ? "v1beta" : "v1";


      
      const response = await fetch(
        `https://generativelanguage.googleapis.com/${apiVersion}/models/${modelName}:generateContent?key=${apiKey}`,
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
        const errorMsg = data.error?.message || "Unknown API error";
        lastError = `Model ${modelName} failed: ${errorMsg}`;
        console.warn(`⚠️ ${lastError}`, JSON.stringify(data));
        // Continue to next model
      }
    } catch (err: any) {
      lastError = `Fetch error for ${modelName}: ${err.message || String(err)}`;
      console.error(`❌ ${lastError}`);
      // Continue to next model
    }
  }

  return `Error: AI generation failed. Last error: ${lastError}. Please check your API key and quota in Google AI Studio.`;
}

