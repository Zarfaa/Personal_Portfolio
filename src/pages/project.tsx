import { useState } from "react";

export const Project = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index : any) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const services = [
    {
      title: "One Platform - Smart Office Platform",
      role: "Full-Stack Developer",
      description:
        "A comprehensive production-grade smart office application designed to streamline workplace workflows, enhance real-time communications, and optimize general workspace performance.",
      features: [
        "Build production-grade React & Next.js applications with responsive and mobile-first interfaces.",
        "Implement robust state management alongside optimized performance metrics and Core Web Vitals.",
        "Integrate REST APIs and real-time WebSocket features while ensuring strict accessibility and SEO standards.",
      ],
      tags: ["React.js", "Next.js", "Redux", "WebSockets", "Tailwind CSS"],
    },
    {
      title: "PureCS - Lab Report Automation",
      role: "Full-Stack Developer",
      description:
        "A rule-based laboratory automation platform built to safely ingest massive datasets, automate complex healthcare result calculations, and handle background data migrations seamlessly.",
      features: [
        "Implemented rule-based data processing logic to automate CSV/XLS lab report ingestion and seed databases from millions of records.",
        "Build secure authentication ecosystems utilizing modern JWT implementations paired with Role-Based Access Control (RBAC).",
        "Designed performant MS SQL Server database schemas integrated with background jobs, message queues, and caching layers.",
      ],
      tags: ["MS SQL", "Node.js", "JWT", "Redis", "TypeScript"],
    },
    {
      title: "Analytics Auditor",
      role: "Full-Stack Developer",
      description:
        "A marketing analytics and business intelligence platform that transforms raw Google Ads and GA4 metrics into digestible, high-impact insights for enterprise marketing teams.",
      features: [
        "Built a marketing analytics platform that transforms complex Google Ads and GA4 data into actionable insights for performance optimization.",
        "Optimized, re-architected, and redesigned the responsive user interface for higher user engagement.",
        "Created a securely segregated, standalone Authentication Application to protect cross-tenant infrastructure.",
      ],
      tags: ["React.js", "GA4", "Google Ads API", "Node.js", "Tailwind CSS"],
    },
  ];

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
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              <div>
                {/* Card Title Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="text-xl font-bold text-gray-900 leading-snug">
                    {service.title}
                  </h2>
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md whitespace-nowrap">
                    {service.role}
                  </span>
                </div>

                {/* Project Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Contributions Label */}
                <h3 className="text-sm font-bold text-gray-800 mb-4 tracking-wide">
                  Contributions:
                </h3>

                {/* Features (2 or full based on state) */}
                <ul className="space-y-4 mb-8">
                  {service.features
                    .slice(
                      0,
                      expandedIndex === index ? service.features.length : 2
                    )
                    .map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border border-emerald-200 bg-emerald-50 flex items-center justify-center">
                          <svg
                            className="w-3 h-3 text-emerald-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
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
                  {service.tags.map((tag, tagIndex) => (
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