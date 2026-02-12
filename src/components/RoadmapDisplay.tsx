import React from 'react';
import { motion } from 'framer-motion';
import { Download, Book, ExternalLink } from 'lucide-react';
import type { RecommendationResponse } from '../services/generatorService';
import { downloadJSON, downloadMarkdown, downloadPDF } from '../utils/exportUtils';

interface RoadmapDisplayProps {
    data: RecommendationResponse;
}

const RoadmapDisplay: React.FC<RoadmapDisplayProps> = ({ data }) => {
    const levels = [
        { title: "Level 1: Foundation", content: data.roadmap.level_1_foundation, color: "bg-blue-500" },
        { title: "Level 2: Intermediate", content: data.roadmap.level_2_intermediate, color: "bg-indigo-500" },
        { title: "Level 3: Advanced", content: data.roadmap.level_3_advanced, color: "bg-purple-500" },
    ];

    return (
        <div className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Your Personalized Roadmap</h2>
                    <p className="text-gray-500">Estimated Timeline: <span className="font-semibold text-primary-600">{data.estimated_timeline}</span></p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => downloadPDF(data)} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                        <Download size={16} /> PDF
                    </button>
                    <button onClick={() => downloadJSON(data)} className="flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-colors">
                        <Download size={16} /> JSON
                    </button>
                    <button onClick={() => downloadMarkdown(data)} className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                        <Download size={16} /> Markdown
                    </button>
                </div>
            </div>

            <div className="relative border-l-4 border-gray-200 ml-4 md:ml-8 space-y-12 pl-8 pb-4">
                {levels.map((level, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="relative"
                    >
                        <div className={`absolute -left-[45px] top-0 w-6 h-6 rounded-full border-4 border-white shadow-md ${level.color}`} />

                        <h3 className="text-2xl font-bold text-gray-800 mb-6">{level.title}</h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            {level.content.map((topic, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                                        <Book size={18} className="text-primary-500" />
                                        {topic.topic}
                                    </h4>

                                    <ul className="mb-4 space-y-1">
                                        {topic.subtopics.map((sub, j) => (
                                            <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 flex-shrink-0" />
                                                {sub}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-4 border-t border-gray-50">
                                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Recommended Resources</p>
                                        <div className="space-y-2">
                                            {topic.resources.map((res, k) => (
                                                <a
                                                    key={k}
                                                    href={res.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center justify-between p-2 rounded-lg bg-gray-50 hover:bg-primary-50 transition-colors group"
                                                >
                                                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">{res.platform}</span>
                                                    <span className="flex items-center gap-1 text-xs text-gray-500">
                                                        {res.type} <ExternalLink size={12} />
                                                    </span>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="relative"
                >
                    <div className="absolute -left-[45px] top-0 w-6 h-6 rounded-full border-4 border-white shadow-md bg-green-500" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Level 4: Job Preparation</h3>

                    <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100">
                        <div className="grid md:grid-cols-2 gap-8">
                            {data.roadmap.level_4_job_preparation.map((prep, m) => (
                                <React.Fragment key={m}>
                                    <div>
                                        <h4 className="font-bold text-lg mb-4 text-green-800">Portfolio Projects</h4>
                                        <ul className="space-y-2">
                                            {prep.portfolio_projects.map((p, n) => (
                                                <li key={n} className="flex items-center gap-2 text-gray-700">
                                                    <div className="w-2 h-2 rounded-full bg-green-400" /> {p}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-4 text-green-800">Certifications</h4>
                                        <ul className="space-y-2">
                                            {prep.certifications.map((c, o) => (
                                                <li key={o} className="flex items-center gap-2 text-gray-700">
                                                    <div className="w-2 h-2 rounded-full bg-green-400" /> {c}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="mt-12 bg-gray-900 text-white p-8 rounded-2xl text-center">
                <h3 className="text-2xl font-bold mb-4">Additional Skills & Tools</h3>
                <div className="flex flex-wrap justify-center gap-3">
                    {data.additional_skills_to_learn.map((skill, i) => (
                        <span key={`skill-${i}`} className="px-4 py-2 bg-gray-800 rounded-full text-sm hover:bg-gray-700 transition-colors cursor-default">{skill}</span>
                    ))}
                    {data.tools_to_master.map((tool, i) => (
                        <span key={`tool-${i}`} className="px-4 py-2 bg-gray-800 rounded-full text-sm hover:bg-gray-700 transition-colors cursor-default border border-gray-700">{tool}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RoadmapDisplay;
