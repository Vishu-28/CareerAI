export interface CareerSuggestion {
    career_name: string;
    match_percentage: string;
    why_this_career: string;
    average_salary_range: string;
    future_demand: string;
}

export interface Resource {
    platform: string;
    website: string;
    type: "Free" | "Paid";
}

export interface Topic {
    topic: string;
    subtopics: string[];
    resources: Resource[];
}

export interface CareerRoadmap {
    level_1_foundation: Topic[];
    level_2_intermediate: Topic[];
    level_3_advanced: Topic[];
    level_4_job_preparation: Array<{
        portfolio_projects: string[];
        certifications: string[];
        resume_tips: string[];
        interview_topics: string[];
    }>;
}

export interface RecommendationResponse {
    career_suggestions: CareerSuggestion[];
    recommended_career: {
        career_name: string;
        reason_for_selection: string;
    };
    roadmap: CareerRoadmap;
    estimated_timeline: string;
    additional_skills_to_learn: string[];
    tools_to_master: string[];
    download_ready_summary: string;
}


// Import SDK
import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const generateRoadmap = async (
    skills: string,
    interests: string,
    education: string,
    experience: string,
    industry?: string,
    duration?: string,
    country?: string
): Promise<RecommendationResponse> => {

    if (!GEMINI_API_KEY) {
        console.error("Error: VITE_GEMINI_API_KEY is missing. Please check your .env file and restart the server.");
        throw new Error("Missing API Key. Check your .env file.");
    }

    try {
        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        // Use a model that supports JSON mode if available, or just standard Flash with prompt engineering
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `
        You are an expert Career Advisor AI.
        Generate a detailed career roadmap in strict JSON format based on the following user profile:
        - Skills: ${skills}
        - Interests: ${interests}
        - Education: ${education}
        - Experience: ${experience}
        - Preferred Industry: ${industry || "Any"}
        - Duration Goal: ${duration || "Flexible"}
        - Country: ${country || "Global"}

        The JSON must strictly follow this schema:
        {
          "career_suggestions": [
            { "career_name": "string", "match_percentage": "string (e.g. 95%)", "why_this_career": "string", "average_salary_range": "string", "future_demand": "string" } 
          ] (Top 3 suggestions),
          "recommended_career": { "career_name": "string", "reason_for_selection": "string" },
          "roadmap": {
            "level_1_foundation": [ { "topic": "string", "subtopics": ["string"], "resources": [{ "platform": "string", "website": "string", "type": "Free/Paid" }] } ],
            "level_2_intermediate": [],
            "level_3_advanced": [],
            "level_4_job_preparation": [ { "portfolio_projects": ["string"], "certifications": ["string"], "resume_tips": ["string"], "interview_topics": ["string"] } ]
          },
          "estimated_timeline": "string",
          "additional_skills_to_learn": ["string"],
          "tools_to_master": ["string"],
          "download_ready_summary": "string"
        }

        IMPORTANT: Return ONLY the JSON. Do not include markdown formatting (like \`\`\`json).
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        if (!text) {
            throw new Error("Empty response from AI");
        }

        // Clean markdown if present
        const jsonStr = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        return JSON.parse(jsonStr) as RecommendationResponse;

    } catch (error: any) {
        console.error("AI Generation Failed:", error);

        let errorMessage = "Unknown Error";
        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (typeof error === 'string') {
            errorMessage = error;
        }

        // Check for common SDK errors
        if (errorMessage.includes("403")) {
            errorMessage += " (Check if API Key is valid and has permissions)";
        } else if (errorMessage.includes("400")) {
            errorMessage += " (Bad Request - Check input data)";
        }

        alert(`AI Generation Failed: ${errorMessage}`);
        throw error;
    }
};
