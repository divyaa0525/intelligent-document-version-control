const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.generateSummary = async (oldText, newText) => {
  const prompt = `
Summarize the changes between the following versions:

OLD VERSION:
${oldText}

NEW VERSION:
${newText}

Provide a short, human-readable summary.
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return response.choices[0].message.content;
};
