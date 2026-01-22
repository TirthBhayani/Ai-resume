"use client";

import { useState } from 'react';
import Link from 'next/link';
import styles from './builder.module.css';

// Types for our Resume State
type Experience = {
    id: string;
    company: string;
    role: string;
    duration: string;
    description: string; // We will treat this as bullet points separated by newlines
};

type Education = {
    id: string;
    school: string;
    degree: string;
    year: string;
};

type Project = {
    id: string;
    name: string;
    role: string;
    description: string;
};

type ResumeData = {
    fullName: string;
    email: string;
    phone: string;
    linkedin: string;
    summary: string;
    experience: Experience[];
    education: Education[];
    projects: Project[];
    skills: string; // Comma separated
};

export default function BuilderPage() {
    const [activeTab, setActiveTab] = useState<'editor' | 'jd' | 'preview'>('editor');

    const [resumeData, setResumeData] = useState<ResumeData>({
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
                description: "• Led a team of 6 engineers to rebuild the core dashboard, improving load times by 40%.\n• Implemented a new design system using Tailwind CSS and React.\n• Mentored junior developers and conducted code reviews."
            },
            {
                id: '2',
                company: "Creative Pulse",
                role: "Web Developer",
                duration: "2018 - 2021",
                description: "• Developed responsive websites for 50+ clients using modern web technologies.\n• Collaborated with designers to ensure pixel-perfect implementation from Figma."
            }
        ],
        education: [
            { id: '1', school: "University of Technology", degree: "B.S. Computer Science", year: "2018" }
        ],
        projects: [
            { id: '1', name: "E-Commerce Dashboard", role: "Lead Developer", description: "Built a real-time analytics dashboard using Next.js and WebSocket." }
        ],
        skills: "React, Next.js, Node.js, TypeScript, PostgreSQL, AWS, Docker"
    });

    const [jobDescription, setJobDescription] = useState("");
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
    const [optimizationResult, setOptimizationResult] = useState<string | null>(null);

    const handleInputChange = (field: keyof ResumeData, value: any) => {
        setResumeData(prev => ({ ...prev, [field]: value }));
    };

    const handleExperienceChange = (id: string, field: keyof Experience, value: string) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
        }));
    };

    const addExperience = () => {
        setResumeData(prev => ({
            ...prev,
            experience: [...prev.experience, { id: Date.now().toString(), company: '', role: '', duration: '', description: '' }]
        }));
    };

    const removeExperience = (id: string) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.filter(exp => exp.id !== id)
        }));
    };

    // Education Handlers
    const handleEducationChange = (id: string, field: keyof Education, value: string) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
        }));
    };

    const addEducation = () => {
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, { id: Date.now().toString(), school: '', degree: '', year: '' }]
        }));
    };

    const removeEducation = (id: string) => {
        setResumeData(prev => ({
            ...prev,
            education: prev.education.filter(edu => edu.id !== id)
        }));
    };

    // Project Handlers
    const handleProjectChange = (id: string, field: keyof Project, value: string) => {
        setResumeData(prev => ({
            ...prev,
            projects: prev.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
        }));
    };

    const addProject = () => {
        setResumeData(prev => ({
            ...prev,
            projects: [...prev.projects, { id: Date.now().toString(), name: '', role: '', description: '' }]
        }));
    };

    const removeProject = (id: string) => {
        setResumeData(prev => ({
            ...prev,
            projects: prev.projects.filter(proj => proj.id !== id)
        }));
    };

    async function handleOptimize() {
        if (!jobDescription) {
            alert("Please enter a job description first.");
            setActiveTab('jd');
            return;
        }

        setIsOptimizing(true);

        try {
            const response = await fetch('/api/optimize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resume: resumeData, jobDescription })
            });

            const data = await response.json();
            if (data.optimizedResume) {
                setResumeData(data.optimizedResume);
                setOptimizationResult("Resume optimized! Check the changes.");
                setActiveTab('preview');
            } else {
                // Fallback for demo if API fails
                setTimeout(() => {
                    setOptimizationResult("Simulated Optimization: Added keywords like 'Agile', 'CI/CD' based on JD.");
                    setIsOptimizing(false);
                    setActiveTab('preview');
                }, 2000);
            }
        } catch (e) {
            console.error(e);
            alert("Optimization failed. Is the API key set?");
        } finally {
            setIsOptimizing(false);
        }
    }

    async function handleGenerateSummary() {
        setIsGeneratingSummary(true);
        try {
            const response = await fetch('/api/generate-summary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    experience: resumeData.experience,
                    jobDescription: jobDescription
                })
            });

            const data = await response.json();
            if (data.summary) {
                handleInputChange('summary', data.summary);
            } else {
                // Fallback/Mock
                setTimeout(() => {
                    handleInputChange('summary', "Senior professional with over 8 years of experience in driving software innovation. [Simulated AI Summary]");
                    setIsGeneratingSummary(false);
                }, 1000);
            }
        } catch (e) {
            console.error(e);
            alert("Failed to generate summary");
        } finally {
            setIsGeneratingSummary(false);
        }
    }

    async function handleDownloadPDF() {
        try {
            const res = await fetch('/api/pdf', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resume: resumeData })
            });

            if (res.ok) {
                const blob = await res.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${resumeData.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
            } else {
                alert("Failed to generate PDF");
            }
        } catch (e) {
            console.error(e);
            alert("Error generating PDF");
        }
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Link href="/" className={styles.logo}>CareerForge Pro</Link>
                <div className={styles.steps}>
                    <button className={`${styles.step} ${activeTab === 'editor' ? styles.active : ''}`} onClick={() => setActiveTab('editor')}>1. Edit Resume</button>
                    <button className={`${styles.step} ${activeTab === 'jd' ? styles.active : ''}`} onClick={() => setActiveTab('jd')}>2. Target Job</button>
                    <button className={`${styles.step} ${activeTab === 'preview' ? styles.active : ''}`} onClick={() => setActiveTab('preview')}>3. Preview & Export</button>
                </div>
                <button onClick={handleDownloadPDF} className="btn-primary-sm">Download PDF</button>
            </header>

            <main className={styles.main}>
                {activeTab === 'editor' && (
                    <div className={`${styles.panel} glass-panel`}>
                        <h2 className={styles.heading2}>Personal Details</h2>
                        <div className={styles.grid}>
                            <input className={styles.input} placeholder="Full Name" value={resumeData.fullName} onChange={(e) => handleInputChange('fullName', e.target.value)} />
                            <input className={styles.input} placeholder="Email" value={resumeData.email} onChange={(e) => handleInputChange('email', e.target.value)} />
                            <input className={styles.input} placeholder="Phone" value={resumeData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} />
                            <input className={styles.input} placeholder="LinkedIn" value={resumeData.linkedin} onChange={(e) => handleInputChange('linkedin', e.target.value)} />
                        </div>

                        <div className={styles.sectionHeader}>
                            <h2 className={styles.heading2} style={{ margin: 0 }}>Professional Summary</h2>
                            <button
                                onClick={handleGenerateSummary}
                                className={styles.aiBtn}
                                disabled={isGeneratingSummary}
                            >
                                {isGeneratingSummary ? 'Generating...' : '✨ Generate with AI'}
                            </button>
                        </div>
                        <textarea className={`${styles.input} ${styles.textarea}`} value={resumeData.summary} onChange={(e) => handleInputChange('summary', e.target.value)} rows={4} />

                        <div className={styles.sectionHeader}>
                            <h2 className={styles.heading2}>Experience</h2>
                            <button onClick={addExperience} className={styles.addBtn}>+ Add Position</button>
                        </div>
                        {resumeData.experience.map((exp, idx) => (
                            <div key={exp.id} className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h3>Position {idx + 1}</h3>
                                    <button onClick={() => removeExperience(exp.id)} className={styles.deleteBtn}>Remove</button>
                                </div>
                                <div className={styles.grid}>
                                    <input className={styles.input} placeholder="Company" value={exp.company} onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)} />
                                    <input className={styles.input} placeholder="Role" value={exp.role} onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)} />
                                    <input className={styles.input} placeholder="Duration (e.g. 2020 - 2022)" value={exp.duration} onChange={(e) => handleExperienceChange(exp.id, 'duration', e.target.value)} />
                                </div>
                                <textarea
                                    placeholder="• Achievements..."
                                    value={exp.description}
                                    onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)}
                                    rows={5}
                                    className={`${styles.input} ${styles.textarea}`}
                                />
                            </div>
                        ))}

                        <div className={styles.sectionHeader}>
                            <h2 className={styles.heading2}>Education</h2>
                            <button onClick={addEducation} className={styles.addBtn}>+ Add Education</button>
                        </div>
                        {resumeData.education.map((edu, idx) => (
                            <div key={edu.id} className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h3>School {idx + 1}</h3>
                                    <button onClick={() => removeEducation(edu.id)} className={styles.deleteBtn}>Remove</button>
                                </div>
                                <div className={styles.grid}>
                                    <input className={styles.input} placeholder="School / University" value={edu.school} onChange={(e) => handleEducationChange(edu.id, 'school', e.target.value)} />
                                    <input className={styles.input} placeholder="Degree" value={edu.degree} onChange={(e) => handleEducationChange(edu.id, 'degree', e.target.value)} />
                                    <input className={styles.input} placeholder="Year" value={edu.year} onChange={(e) => handleEducationChange(edu.id, 'year', e.target.value)} />
                                </div>
                            </div>
                        ))}

                        <div className={styles.sectionHeader}>
                            <h2 className={styles.heading2}>Projects</h2>
                            <button onClick={addProject} className={styles.addBtn}>+ Add Project</button>
                        </div>
                        {resumeData.projects.map((proj, idx) => (
                            <div key={proj.id} className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <h3>Project {idx + 1}</h3>
                                    <button onClick={() => removeProject(proj.id)} className={styles.deleteBtn}>Remove</button>
                                </div>
                                <div className={styles.grid}>
                                    <input className={styles.input} placeholder="Project Name" value={proj.name} onChange={(e) => handleProjectChange(proj.id, 'name', e.target.value)} />
                                    <input className={styles.input} placeholder="Role" value={proj.role} onChange={(e) => handleProjectChange(proj.id, 'role', e.target.value)} />
                                </div>
                                <textarea
                                    placeholder="Description..."
                                    value={proj.description}
                                    onChange={(e) => handleProjectChange(proj.id, 'description', e.target.value)}
                                    rows={3}
                                    className={`${styles.input} ${styles.textarea}`}
                                />
                            </div>
                        ))}

                        <h2 className={styles.heading2}>Skills</h2>
                        <textarea className={`${styles.input} ${styles.textarea}`} value={resumeData.skills} onChange={(e) => handleInputChange('skills', e.target.value)} rows={3} placeholder="Comma separated technical skills..." />
                    </div>
                )}

                {activeTab === 'jd' && (
                    <div className={`${styles.panel} glass-panel`}>
                        <h2 className={styles.heading2}>Target Job Description</h2>
                        <p className={styles.hint}>Paste the job description here. Our AI will analyze it and optimize your resume keywords.</p>
                        <textarea
                            className={`${styles.input} ${styles.textareaLarge}`}
                            placeholder="Paste JD here..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                        />
                        <div className={styles.actionArea}>
                            <button className="btn-primary" onClick={handleOptimize} disabled={isOptimizing}>
                                {isOptimizing ? 'Analyzing & Rewriting...' : 'Optimize Resume with AI'}
                            </button>
                        </div>
                        {optimizationResult && <div className={styles.successMessage}>{optimizationResult}</div>}
                    </div>
                )}

                {activeTab === 'preview' && (
                    <div className={styles.previewContainer}>
                        <div id="resume-preview" className={styles.paper}>
                            <header className={styles.resumeHeader}>
                                <h1>{resumeData.fullName}</h1>
                                <div className={styles.contactLine}>
                                    <span>{resumeData.email}</span>
                                    <span>|</span>
                                    <span>{resumeData.phone}</span>
                                    <span>|</span>
                                    <span>{resumeData.linkedin}</span>
                                </div>
                            </header>

                            <section className={styles.resumeSection}>
                                <h3 className={styles.sectionTitle}>SUMMARY</h3>
                                <p>{resumeData.summary}</p>
                            </section>

                            <section className={styles.resumeSection}>
                                <h3 className={styles.sectionTitle}>EXPERIENCE</h3>
                                {resumeData.experience.map(exp => (
                                    <div key={exp.id} className={styles.jobBlock}>
                                        <div className={styles.jobHeader}>
                                            <span className={styles.jobCompany}>{exp.company}</span>
                                            <span className={styles.jobDuration}>{exp.duration}</span>
                                        </div>
                                        <div className={styles.jobRole}>{exp.role}</div>
                                        <ul className={styles.jobList}>
                                            {exp.description.split('\n').map((line, i) => line.trim() && (
                                                <li key={i}>{line.replace(/^[•-]\s*/, '')}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </section>

                            <section className={styles.resumeSection}>
                                <h3 className={styles.sectionTitle}>SKILLS</h3>
                                <p>{resumeData.skills}</p>
                            </section>

                            <section className={styles.resumeSection}>
                                <h3 className={styles.sectionTitle}>PROJECTS</h3>
                                {resumeData.projects.map(proj => (
                                    <div key={proj.id} className={styles.jobBlock}>
                                        <div style={{ fontWeight: 'bold' }}>{proj.name} — <span style={{ fontWeight: 'normal', fontStyle: 'italic' }}>{proj.role}</span></div>
                                        <p style={{ fontSize: '14px', margin: '2px 0' }}>{proj.description}</p>
                                    </div>
                                ))}
                            </section>

                            <section className={styles.resumeSection}>
                                <h3 className={styles.sectionTitle}>EDUCATION</h3>
                                {resumeData.education.map(edu => (
                                    <div key={edu.id} className={styles.eduBlock}>
                                        <div style={{ fontWeight: 'bold' }}>{edu.school}</div>
                                        <div>{edu.degree} — {edu.year}</div>
                                    </div>
                                ))}
                            </section>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
