const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`;

export const callGeminiRaw = async ({ messages, systemPrompt }) => {
  const res = await fetch(
    `${GEMINI_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: messages.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        generationConfig: { 
          temperature: 0.7, 
          maxOutputTokens: 1024,
          topP: 0.95,
          topK: 40
        }
      })
    }
  );
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(`Gemini error: ${res.status} - ${errorData.error?.message || 'Unknown error'}`);
  }
  const data = await res.json();
  return data.candidates[0].content.parts[0].text;
};
