import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function POST(request: Request) {
  try {
    const { resume } = await request.json();

    if (!resume) {
      return NextResponse.json({ error: 'Missing resume data' }, { status: 400 });
    }

    // Launch Puppeteer with no-sandbox for better compatibility
    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    // Construct HTML for the PDF
    // We inline styles to ensure the PDF looks exactly as intended without external dependency issues during render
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
        'Content-Disposition': `attachment; filename="${resume.fullName.replace(/\s+/g, '_')}_Resume.pdf"`,
      },
    });

  } catch (error) {
    console.error('PDF Generation error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
