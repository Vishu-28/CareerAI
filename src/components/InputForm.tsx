import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, BookOpen, Briefcase, GraduationCap, Globe, Clock, Sparkles } from 'lucide-react';
import { generateRoadmap, type RecommendationResponse } from '../services/generatorService';

interface InputFormProps {
    onRoadmapGenerated: (data: RecommendationResponse) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onRoadmapGenerated, isLoading, setIsLoading }) => {
    const [formData, setFormData] = useState({
        skills: '',
        interests: '',
        education: 'Bachelor Details',
        experience: 'Beginner',
        industry: '',
        duration: '6 Months',
        country: 'United States'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await generateRoadmap(
                formData.skills,
                formData.interests,
                formData.education,
                formData.experience,
                formData.industry,
                formData.duration,
                formData.country
            );
            onRoadmapGenerated(result);
        } catch (error) {
            console.error("Failed to generate roadmap", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-4xl mx-auto border border-white/20"
        >
            <div className="flex items-center gap-3 mb-6">
                <Sparkles className="text-primary-600 w-6 h-6" />
                <h2 className="text-2xl font-bold text-gray-800">Design Your Future</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700">
                            <span className="flex items-center gap-2 mb-1"><BookOpen size={16} className="text-primary-500" /> Current Skills</span>
                            <textarea
                                name="skills"
                                required
                                value={formData.skills}
                                onChange={handleChange}
                                placeholder="e.g. Python, basic HTML, problem solving..."
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all h-32 resize-none"
                            />
                        </label>

                        <label className="block text-sm font-medium text-gray-700">
                            <span className="flex items-center gap-2 mb-1"><Sparkles size={16} className="text-primary-500" /> Interests</span>
                            <textarea
                                name="interests"
                                required
                                value={formData.interests}
                                onChange={handleChange}
                                placeholder="e.g. AI, Web Design, Data Analysis..."
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all h-32 resize-none"
                            />
                        </label>
                    </div>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <label className="block text-sm font-medium text-gray-700">
                                <span className="flex items-center gap-2 mb-1"><GraduationCap size={16} className="text-primary-500" /> Education</span>
                                <select
                                    name="education"
                                    value={formData.education}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all"
                                >
                                    <option>High School</option>
                                    <option>Associate Degree</option>
                                    <option>Bachelor Details</option>
                                    <option>Master's Degree</option>
                                    <option>PhD</option>
                                    <option>Self Taught</option>
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                <span className="flex items-center gap-2 mb-1"><Briefcase size={16} className="text-primary-500" /> Experience</span>
                                <select
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all"
                                >
                                    <option>Beginner (0-1 yrs)</option>
                                    <option>Intermediate (1-3 yrs)</option>
                                    <option>Advanced (3-5 yrs)</option>
                                    <option>Expert (5+ yrs)</option>
                                </select>
                            </label>
                        </div>

                        <label className="block text-sm font-medium text-gray-700">
                            <span className="flex items-center gap-2 mb-1"><Globe size={16} className="text-primary-500" /> Preferred Industry</span>
                            <input
                                type="text"
                                name="industry"
                                value={formData.industry}
                                onChange={handleChange}
                                placeholder="e.g. Tech, Finance, Healthcare..."
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all"
                            />
                        </label>

                        <div className="grid grid-cols-2 gap-4">
                            <label className="block text-sm font-medium text-gray-700">
                                <span className="flex items-center gap-2 mb-1"><Clock size={16} className="text-primary-500" /> Duration Goal</span>
                                <input
                                    type="text"
                                    name="duration"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    placeholder="e.g. 6 Months"
                                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all"
                                />
                            </label>

                            <label className="block text-sm font-medium text-gray-700">
                                <span className="flex items-center gap-2 mb-1"><Globe size={16} className="text-primary-500" /> Country</span>
                                <input
                                    type="text"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    placeholder="e.g. USA"
                                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/50 transition-all"
                                />
                            </label>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-primary-500/25 hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            Generating Roadmap...
                        </>
                    ) : (
                        <>
                            <Send size={20} />
                            Generate My Career Roadmap
                        </>
                    )}
                </button>
            </form>
        </motion.div>
    );
};

export default InputForm;
