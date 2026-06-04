import { useState } from "react";
import { FiExternalLink } from "react-icons/fi"; // 👈 Added for clean external link indicators
import { projects } from "../assets/static_data";

export const Project = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="bg-[#f8fafc] py-20 px-4 sm:px-6 lg:px-8 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#1e1b4b] mb-3 tracking-tight">
            Projects
          </h1>
          <p className="text-gray-500 text-lg">
            Here are some of the projects I've been working on recently
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              <div>
                {/* Card Title Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-xl font-bold text-gray-900 leading-snug hover:text-purple-600 transition-colors"
                    >
                      {project.title}
                      <FiExternalLink className="w-4 h-4 text-gray-400 group-hover:text-purple-600 transition-colors flex-shrink-0" />
                    </a>
                  ) : (
                    <h2 className="text-xl font-bold text-gray-900 leading-snug">
                      {project.title}
                    </h2>
                  )}
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md whitespace-nowrap">
                    {project.role}
                  </span>
                </div>

                {/* Project Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Contributions Label */}
                <h3 className="text-sm font-bold text-gray-800 mb-4 tracking-wide">
                  Contributions:
                </h3>

                {/* Features (2 or full based on state) */}
                <ul className="space-y-4 mb-8">
                  {project.features
                    .slice(
                      0,
                      expandedIndex === index ? project.features.length : 2
                    )
                    .map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center">
                          <svg
                            className="w-3 h-3 text-emerald-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Bottom Actions */}
              <div>
                <button
                  onClick={() => toggleExpand(index)}
                  className="text-sm font-semibold text-purple-600 hover:text-purple-800 transition-colors mb-6 inline-flex items-center"
                >
                  {expandedIndex === index ? "View Less" : "View More"}
                </button>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors px-3 py-1.5 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};