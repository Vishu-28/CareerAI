import jsPDF from 'jspdf';
import type { RecommendationResponse } from '../services/generatorService';

export const downloadJSON = (data: RecommendationResponse) => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `career_roadmap_${data.recommended_career.career_name.replace(/\s+/g, '_').toLowerCase()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const downloadMarkdown = (data: RecommendationResponse) => {
    let md = `# Career Roadmap: ${data.recommended_career.career_name}\n\n`;
    md += `**Timeline:** ${data.estimated_timeline}\n`;
    md += `**Why this career:** ${data.recommended_career.reason_for_selection}\n\n`;

    md += `## Career Suggestions\n`;
    data.career_suggestions.forEach(c => {
        md += `- **${c.career_name}** (${c.match_percentage} Match): ${c.why_this_career}\n`;
    });

    md += `\n## Learning Roadmap\n`;

    md += `### Level 1: Foundation\n`;
    data.roadmap.level_1_foundation.forEach(topic => {
        md += `- **${topic.topic}**\n`;
        topic.subtopics.forEach(st => md += `  - ${st}\n`);
        md += `  - *Resources:*\n`;
        topic.resources.forEach(r => md += `    - [${r.platform}](${r.website}) (${r.type})\n`);
    });

    md += `\n### Level 2: Intermediate\n`;
    data.roadmap.level_2_intermediate.forEach(topic => {
        md += `- **${topic.topic}**\n`;
        topic.subtopics.forEach(st => md += `  - ${st}\n`);
        md += `  - *Resources:*\n`;
        topic.resources.forEach(r => md += `    - [${r.platform}](${r.website}) (${r.type})\n`);
    });

    md += `\n### Level 3: Advanced\n`;
    data.roadmap.level_3_advanced.forEach(topic => {
        md += `- **${topic.topic}**\n`;
        topic.subtopics.forEach(st => md += `  - ${st}\n`);
        md += `  - *Resources:*\n`;
        topic.resources.forEach(r => md += `    - [${r.platform}](${r.website}) (${r.type})\n`);
    });

    md += `\n### Level 4: Job Preparation\n`;
    data.roadmap.level_4_job_preparation.forEach(item => {
        md += `#### Projects\n`;
        item.portfolio_projects.forEach(p => md += `- ${p}\n`);
        md += `#### Certifications\n`;
        item.certifications.forEach(c => md += `- ${c}\n`);
        md += `#### Resume Tips\n`;
        item.resume_tips.forEach(t => md += `- ${t}\n`);
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `career_roadmap_${data.recommended_career.career_name.replace(/\s+/g, '_').toLowerCase()}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const downloadPDF = (data: RecommendationResponse) => {
    const doc = new jsPDF();
    let y = 20;
    const lineHeight = 7;
    const pageHeight = 280;
    const margin = 20;
    const maxWidth = 170;

    const checkPageBreak = (heightNeeded: number = lineHeight) => {
        if (y + heightNeeded > pageHeight) {
            doc.addPage();
            y = 20;
        }
    };

    // Header
    doc.setFontSize(22);
    doc.setTextColor(33, 150, 243); // Blue
    doc.text(`Career Roadmap: ${data.recommended_career.career_name}`, margin, y);
    doc.setTextColor(0, 0, 0); // Black
    y += 12;

    // Timeline
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Estimated Timeline: ${data.estimated_timeline}`, margin, y);
    doc.setFont("helvetica", "normal");
    y += 10;

    // Reasoning
    const splitReason = doc.splitTextToSize(`Why: ${data.recommended_career.reason_for_selection}`, maxWidth);
    doc.text(splitReason, margin, y);
    y += (splitReason.length * lineHeight) + 5;

    // Career Suggestions
    checkPageBreak(15);
    doc.setFontSize(16);
    doc.setTextColor(33, 150, 243);
    doc.text("Top Career Suggestions", margin, y);
    doc.setTextColor(0, 0, 0);
    y += 10;

    doc.setFontSize(12);
    data.career_suggestions.forEach(c => {
        checkPageBreak(lineHeight * 3);
        doc.setFont("helvetica", "bold");
        doc.text(`• ${c.career_name} (${c.match_percentage} Match)`, margin + 5, y);
        y += 6;
        doc.setFont("helvetica", "normal");
        const why = doc.splitTextToSize(c.why_this_career, maxWidth - 10);
        doc.text(why, margin + 10, y);
        y += (why.length * 6) + 4;
    });

    y += 5;

    // Roadmap Levels
    checkPageBreak(15);
    doc.setFontSize(16);
    doc.setTextColor(33, 150, 243);
    doc.text("Learning Roadmap", margin, y);
    doc.setTextColor(0, 0, 0);
    y += 10;

    doc.setFontSize(12);

    const addTopicSection = (levelTitle: string, topics: any[]) => {
        checkPageBreak(15);
        doc.setFont("helvetica", "bold");
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, y - 5, maxWidth, 10, 'F');
        doc.text(levelTitle, margin + 2, y + 2);
        y += 12;
        doc.setFont("helvetica", "normal");

        topics.forEach(topic => {
            checkPageBreak(12);
            doc.setFont("helvetica", "bold");
            doc.text(`- ${topic.topic}`, margin + 5, y);
            y += 6;
            doc.setFont("helvetica", "normal");

            // Subtopics
            if (topic.subtopics && topic.subtopics.length > 0) {
                topic.subtopics.forEach((st: string) => {
                    checkPageBreak();
                    doc.text(`  • ${st}`, margin + 10, y);
                    y += 6;
                });
            }

            // Resources
            if (topic.resources && topic.resources.length > 0) {
                checkPageBreak();
                doc.setFont("helvetica", "italic");
                doc.setFontSize(10);
                doc.text(`  Resources:`, margin + 10, y);
                y += 5;
                topic.resources.forEach((r: any) => {
                    checkPageBreak();
                    doc.setTextColor(0, 0, 255);
                    const resText = `${r.platform} (${r.type})`;
                    doc.textWithLink(`    - ${resText}`, margin + 15, y, { url: r.website });
                    y += 5;
                });
                doc.setTextColor(0, 0, 0);
                doc.setFont("helvetica", "normal");
                doc.setFontSize(12);
                y += 2;
            }
            y += 4;
        });
        y += 6;
    };

    addTopicSection("Level 1: Foundation", data.roadmap.level_1_foundation);
    addTopicSection("Level 2: Intermediate", data.roadmap.level_2_intermediate);
    addTopicSection("Level 3: Advanced", data.roadmap.level_3_advanced);

    // Level 4
    if (data.roadmap.level_4_job_preparation.length > 0) {
        const jobs = data.roadmap.level_4_job_preparation[0];
        checkPageBreak(15);
        doc.setFont("helvetica", "bold");
        doc.setFillColor(240, 240, 240);
        doc.rect(margin, y - 5, maxWidth, 10, 'F');
        doc.text("Level 4: Job Preparation", margin + 2, y + 2);
        y += 12;

        const addList = (title: string, items: string[]) => {
            if (items.length === 0) return;
            checkPageBreak();
            doc.setFont("helvetica", "bold");
            doc.text(title, margin + 5, y);
            y += 6;
            doc.setFont("helvetica", "normal");
            items.forEach(item => {
                checkPageBreak();
                doc.text(`  • ${item}`, margin + 10, y);
                y += 6;
            });
            y += 4;
        }

        addList("Projects", jobs.portfolio_projects);
        addList("Certifications", jobs.certifications);
        addList("Resume Tips", jobs.resume_tips);
        addList("Interview Topics", jobs.interview_topics);
    }

    doc.save(`career_roadmap_${data.recommended_career.career_name.replace(/\s+/g, '_').toLowerCase()}.pdf`);
};
