import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'sk-placeholder', // Will fail gracefully if not set
});

export async function POST(request: Request) {
    try {
        const { resume, jobDescription } = await request.json();

        if (!resume || !jobDescription) {
            return NextResponse.json({ error: 'Missing resume or job description' }, { status: 400 });
        }

        if (!process.env.OPENAI_API_KEY) {
            console.log("No OpenAI API Key found. Returning mock data.");
            // Mock response for dev without keys
            const mockResume = { ...resume };
            mockResume.experience = mockResume.experience.map((exp: any) => ({
                ...exp,
                description: exp.description + "\n• [AI Optimized] Aligned with " + jobDescription.substring(0, 20) + "..."
            }));
            return NextResponse.json({
                optimizedResume: mockResume,
                message: "Authorized API Key missing. Returned mock optimization."
            });
        }

        const prompt = `
    You are an expert Resume Writer and ATS Architect.
    
    Task: Rewrite the bullet points in the "experience" section of the provided JSON resume to better align with the provided Job Description.
    - Use relevant keywords from the JD.
    - Use the STAR method (Situation, Task, Action, Result) where possible.
    - Quantify results.
    - Do NOT invent fake experience, just rephrase existing points to sound more impactful and relevant.
    - Return ONLY the updated JSON object for the resume. Do not add markdown formatting.

    Resume JSON:
    ${JSON.stringify(resume)}

    Job Description:
    ${jobDescription}
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a helpful assistant that outputs JSON." }, { role: "user", content: prompt }],
            model: "gpt-4o",
            response_format: { type: "json_object" },
        });

        const content = completion.choices[0].message.content;
        if (!content) throw new Error("No content from OpenAI");

        const optimizedResume = JSON.parse(content);

        return NextResponse.json({ optimizedResume });

    } catch (error) {
        console.error('Optimization error:', error);
        return NextResponse.json({ error: 'Failed to optimize resume' }, { status: 500 });
    }
}
