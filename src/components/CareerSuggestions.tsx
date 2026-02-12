import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Star, CheckCircle } from 'lucide-react';
import type { RecommendationResponse } from '../services/generatorService';

interface CareerSuggestionsProps {
    data: RecommendationResponse;
}

const CareerSuggestions: React.FC<CareerSuggestionsProps> = ({ data }) => {
    return (
        <div className="space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
                {data.career_suggestions.map((career, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-6 rounded-2xl border ${career.career_name === data.recommended_career.career_name
                            ? 'bg-primary-50/50 border-primary-200 shadow-xl shadow-primary-500/10'
                            : 'bg-white border-gray-100 shadow-lg'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-gray-900">{career.career_name}</h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${parseInt(career.match_percentage) >= 90 ? 'bg-green-100 text-green-700' :
                                parseInt(career.match_percentage) >= 80 ? 'bg-blue-100 text-blue-700' :
                                    'bg-yellow-100 text-yellow-700'
                                }`}>
                                {career.match_percentage} Match
                            </span>
                        </div>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{career.why_this_career}</p>

                        <div className="space-y-2 pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                <DollarSign size={16} className="text-green-600" />
                                <span>{career.average_salary_range}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                <TrendingUp size={16} className="text-blue-600" />
                                <span>Demand: <span className="font-semibold">{career.future_demand}</span></span>
                            </div>
                        </div>

                        {career.career_name === data.recommended_career.career_name && (
                            <div className="mt-4 flex items-center gap-2 text-primary-700 bg-primary-100/50 px-3 py-2 rounded-lg text-sm font-medium">
                                <Star size={16} className="fill-current" />
                                Recommended Path
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 rounded-2xl text-white shadow-2xl overflow-hidden relative"
            >
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4 text-primary-300">
                        <CheckCircle className="w-6 h-6" />
                        <h3 className="text-sm font-bold uppercase tracking-wider">Top Recommendation</h3>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{data.recommended_career.career_name}</h2>
                    <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
                        {data.recommended_career.reason_for_selection}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        {/* Tags could go here if available */}
                    </div>
                </div>

                {/* Abstract Pattern Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </motion.div>
        </div>
    );
};

export default CareerSuggestions;
