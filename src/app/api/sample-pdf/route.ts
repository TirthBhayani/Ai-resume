import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';
import fs from 'fs';

// Initial sample data for demonstration
const sampleResume = {
  fullName: "Alex Rivera",
  email: "alex.rivera@example.com",
  phone: "+1 (555) 123-4567",
  linkedin: "linkedin.com/in/arivera",
  summary: "Senior Full Stack Developer with 8 years of experience building scalable web applications. Expert in React, Node.js, and Cloud Architecture.",
  experience: [
    {
      id: '1',
      company: "TechNova Solutions",
      role: "Senior Frontend Engineer",
      duration: "2021 - Present",
      description: "• Led a team of 6 engineers to rebuild the core dashboard, improving load times by 40%.\n• Implemented a new design system using Tailwind CSS and React."
    },
    {
      id: '2',
      company: "Creative Pulse",
      role: "Web Developer",
      duration: "2018 - 2021",
      description: "• Developed responsive websites for 50+ clients.\n• Collaborated with designers to ensure pixel-perfect implementation."
    }
  ],
  education: [
    { id: '1', school: "University of Technology", degree: "B.S. Computer Science", year: "2018" }
  ],
  projects: [
    { id: '1', name: "E-Commerce Dashboard", role: "Lead Developer", description: "Built a real-time analytics dashboard using Next.js and WebSocket." }
  ],
  skills: "React, Next.js, Node.js, TypeScript, PostgreSQL, AWS, Docker"
};

export async function GET(request: Request) {
  try {
    const resume = sampleResume;

    // Launch Puppeteer with no-sandbox
    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    // Construct HTML for the PDF
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Times New Roman', serif; line-height: 1.5; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        h1 { text-align: center; text-transform: uppercase; margin-bottom: 5px; font-size: 24pt; }
        .contact { text-align: center; margin-bottom: 20px; font-size: 10pt; }
        .contact span { margin: 0 5px; }
        h3 { border-bottom: 1px solid #000; text-transform: uppercase; font-size: 12pt; margin-top: 15px; margin-bottom: 10px; }
        .job { margin-bottom: 15px; }
        .job-header { display: flex; justify-content: space-between; font-weight: bold; }
        .role { font-style: italic; margin-bottom: 5px; }
        ul { margin: 5px 0; padding-left: 20px; }
        li { margin-bottom: 2px; text-align: justify; }
        .edu { margin-bottom: 5px; display: flex; justify-content: space-between; }
      </style>
    </head>
    <body>
      <h1>${resume.fullName}</h1>
      <div class="contact">
        <span>${resume.email}</span>|<span>${resume.phone}</span>|<span>${resume.linkedin}</span>
      </div>

      <h3>Summary</h3>
      <p>${resume.summary}</p>

      <h3>Experience</h3>
      ${resume.experience.map((exp: any) => `
        <div class="job">
          <div class="job-header">
            <span>${exp.company}</span>
            <span>${exp.duration}</span>
          </div>
          <div class="role">${exp.role}</div>
          <ul>
            ${exp.description.split('\n').filter((l: string) => l.trim()).map((l: string) => `<li>${l.replace(/^[•-]\s*/, '')}</li>`).join('')}
          </ul>
        </div>
      `).join('')}

      <h3>Projects</h3>
      ${resume.projects ? resume.projects.map((proj: any) => `
        <div class="job">
          <div class="job-header">
            <span>${proj.name}</span>
          </div>
          <div class="role">${proj.role}</div>
          <p>${proj.description}</p>
        </div>
      `).join('') : ''}

      <h3>Skills</h3>
      <p>${resume.skills}</p>

      <h3>Education</h3>
      ${resume.education.map((edu: any) => `
        <div class="edu">
          <span><b>${edu.school}</b>, ${edu.degree}</span>
          <span>${edu.year}</span>
        </div>
      `).join('')}
    </body>
    </html>
    `;

    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true, margin: { top: '1cm', bottom: '1cm', left: '1cm', right: '1cm' } });

    await browser.close();

    return new NextResponse(pdfBuffer as any, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Sample_Resume.pdf"`,
      },
    });

  } catch (error: any) {
    console.error('Sample PDF Generation error:', error);
    try {
      // Log to file for debugging
      fs.appendFileSync('pdf_error.log', `[${new Date().toISOString()}] ${error.toString()}\n${error.stack}\n`);
    } catch { }

    return NextResponse.json({ error: 'Failed to generate PDF', details: error.message }, { status: 500 });
  }
}
