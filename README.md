# AI Career Advisor 🚀

An intelligent web application that generates personalized career roadmaps based on your skills, interests, and goals. Powered by Google's Gemini AI.

## ✨ Features

- **Personalized Analysis**: Inputs your profile (skills, education, interests) to find the best career matches.
- **AI-Powered Roadmap**: Generates a detailed, step-by-step learning path from beginner to job-ready.
- **Visual Timeline**: Interactive display of learning levels (Foundation, Intermediate, Advanced).
- **Resource Curation**: Suggests specific courses, tutorials, and tools for every topic.
- **Downloadable Reports**: Export your roadmap as **PDF**, **JSON**, or **Markdown**.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Framer Motion (Animations), Lucide React (Icons)
- **AI Integration**: Google Gemini API (`@google/generative-ai`)
- **Utilities**: `jspdf` (PDF generation)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Google Gemini API Key (Get it [here](https://aistudio.google.com/app/apikey))

### Installation

1.  **Clone the repository** (or navigate to the project directory):
    ```bash
    cd careerai
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    - Create a `.env` file in the root directory.
    - Add your Gemini API key:
      ```env
      VITE_GEMINI_API_KEY=your_actual_api_key_here
      ```
    > **Note**: The `.env` file is git-ignored to keep your key secure.

4.  **Start the Development Server**:
    ```bash
    npm run dev
    ```

5.  **Open the App**:
    - Visit `http://localhost:5173` (or the URL shown in your terminal).

## 📝 Usage Guide

1.  **Enter Your Details**: Fill in the form with your current skills, interests, and career goals.
2.  **Generate**: Click "Generate My Career Roadmap". The AI will analyze your profile (this may take a few seconds).
3.  **Explore**:
    - Review the **Top 3 Career Suggestions**.
    - Scroll through the **Learning Roadmap** levels.
4.  **Export**: Use the download buttons at the top of the results section to save your roadmap.

## 🤝 Contributing

Feel free to open issues or submit pull requests to improve the roadmap generation or UI!

---
*Powered by Advanced Logic*
