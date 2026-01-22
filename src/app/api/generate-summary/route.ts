import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'sk-placeholder',
});

export async function POST(request: Request) {
    try {
        const { experience, jobDescription } = await request.json();

        if (!experience) {
            return NextResponse.json({ error: 'Missing experience data' }, { status: 400 });
        }

        if (!process.env.OPENAI_API_KEY) {
            // Mock response
            return NextResponse.json({
                summary: "Experienced professional with a proven track record. [AI Generated Mock Summary] - Please add API Key for real generation."
            });
        }

        const prompt = `
    You are an expert Resume Writer.
    
    Task: Write a compelling Professional Summary (3-4 sentences) for a resume.
    
    Context:
    - The candidate has the following experience: ${JSON.stringify(experience)}
    - ${jobDescription ? `The target job description is: ${jobDescription}` : 'No specific target job provided, make it general but impactful.'}
    
    Guidelines:
    - Focus on achievements and skills.
    - If a target job is provided, tailor the summary to highlight relevant experience.
    - Avoid clichés like "hard worker" or "team player" without context.
    - Return ONLY the summary text, no labels.
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a helpful resume writing assistant." }, { role: "user", content: prompt }],
            model: "gpt-4o",
        });

        const summary = completion.choices[0].message.content?.trim();

        return NextResponse.json({ summary });

    } catch (error) {
        console.error('Summary generation error:', error);
        return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 });
    }
}
