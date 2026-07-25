import groq from "../config/groq.js";

export async function generateExplanation(result) {

    const prompt = `
You are a cybersecurity expert.

A URL has already been analyzed.

Risk Score: ${result.score}

Status: ${result.status}

Reasons:
${result.reasons.join("\n")}

Respond ONLY in JSON.

{
 "explanation":"",
 "tips":[
 "",
 "",
 ""
 ]
}

Keep explanations simple.
`;

    const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            {
                role: "user",
                content: prompt,
            },
        ],
        temperature: 0.3,
    });

    return response.choices[0].message.content;
}