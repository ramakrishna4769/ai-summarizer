export const buildPrompt = (text) => `
You are an assistant that converts text into JSON.

Return ONLY JSON in this format:
{
  "summary": "one sentence",
  "keyPoints": ["point1","point2","point3"],
  "sentiment": "positive | neutral | negative"
}

Text:
${text}
`;