import {
    FaReact,
    FaNodeJs,
    FaDocker,
    FaGithub,
} from "react-icons/fa";

import {
    SiNextdotjs,
    SiRedux,
    SiTypescript,
    SiTailwindcss,
    SiMui,
    SiExpress,
    SiNestjs,
    SiSocketdotio,
    SiMongodb,
    SiPostgresql,
    SiMysql,
    SiRedis,
    SiRabbitmq, 
    SiMicrodotblog
} from "react-icons/si";

export const Services = () => {
    const services = [
        {
            title: "Frontend Engineering",
            features: [
                "Build production-grade React & Next.js applications",
                "Develop responsive and mobile-first interfaces",
                "Create reusable component libraries",
                "Implement state management with Redux & Context API",
                "Optimize performance and Core Web Vitals",
                "Integrate REST APIs and real-time WebSocket features",
                "Ensure accessibility and SEO best practices",
            ],
        },
        {
            title: "Backend & System Architecture",
            features: [
                "Design scalable REST APIs using Node.js & Express",
                "Build secure authentication with JWT & RBAC",
                "Implement real-time systems using Socket.io",
                "Design optimized MongoDB & PostgreSQL schemas",
                "Create background jobs, queues, and caching layers",
                "Integrate third-party APIs and payment gateways",
                "Monitor application health and performance",
            ],
        },
        {
            title: "Full-Stack Product Development",
            features: [
                "Deliver complete MERN stack applications",
                "Build admin dashboards and ERP-style systems",
                "Develop SaaS platforms with multi-tenant architecture",
                "Implement CI/CD and Docker deployment workflows",
                "Create analytics dashboards and reporting systems",
                "Automate business workflows and operations",
                "Deploy scalable cloud-ready applications",
            ],
        },
    ];

    const technologies = [
        {
            category: "Frontend",
            items: [
                { name: "React", icon: <FaReact size={40} /> },
                { name: "Next.js", icon: <SiNextdotjs size={40} /> },
                { name: "TypeScript", icon: <SiTypescript size={40} /> },
                { name: "Redux", icon: <SiRedux size={40} /> },
                { name: "Tailwind CSS", icon: <SiTailwindcss size={40} /> },
                { name: "Material UI", icon: <SiMui size={40} /> },
            ],
        },
        {
            category: "Backend",
            items: [
                { name: "Node.js", icon: <FaNodeJs size={40} /> },
                { name: "Express.js", icon: <SiExpress size={40} /> },
                { name: "NestJS", icon: <SiNestjs size={40} /> },
                { name: "Microservices", icon: <SiMicrodotblog size={40} /> },
                { name: "BullMQ", icon: <SiRabbitmq size={40} /> },
                { name: "Socket.IO", icon: <SiSocketdotio size={40} /> },
            ],
        },
        {
            category: "Database & DevOps",
            items: [
                { name: "MongoDB", icon: <SiMongodb size={40} /> },
                { name: "PostgreSQL", icon: <SiPostgresql size={40} /> },
                { name: "MySQL", icon: <SiMysql size={40} /> },
                { name: "Docker", icon: <FaDocker size={40} /> },
                { name: "GitHub", icon: <FaGithub size={40} /> },
                { name: "Redis", icon: <SiRedis size={40} /> },
            ],
        },
    ];

    return (
        <div className="flex flex-col items-center mt-10 px-4 mb-6 mt-24">
            <h1 className="text-center text-5xl font-bold font-[Roboto] underline underline-offset-4 decoration-[#d7a94b]">
                Services
            </h1>

            <span className="text-center mb-10 text-gray-600">
                Providing end-to-end development services to help automate processes, and create exceptional user experiences.
            </span>

            {/* Services Section */}

            <div className="flex flex-col items-center px-4">

                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-gray-300 rounded-2xl shadow-lg p-5 sm:p-6
                w-full sm:w-[90%] md:w-[45%] lg:w-[400px]
                hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl sm:text-2xl font-semibold font-[Roboto] text-[#d7a94b]">
                                    {service.title}
                                </h2>
                            </div>

                            {/* Features */}
                            <ul className="space-y-4">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <svg
                                            className="w-5 h-5 text-[#d7a94b] flex-shrink-0 mt-1"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>

                                        <span className="text-gray-600 text-sm sm:text-base leading-relaxed">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Technologies Section */}
            <div className="mt-24 w-full max-w-7xl mb-24 px-4">
                <h1 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold font-[Roboto] underline underline-offset-4 decoration-[#d7a94b]">
                    Technologies
                </h1>

                <p className="text-center mb-10 mt-2 text-gray-600 text-sm sm:text-base">
                    Technologies I've been working with recently
                </p>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                    {technologies.map((tech, index) => (
                        <div
                            key={index}
                            className="bg-gray-300 rounded-2xl shadow-lg p-5 sm:p-6
                w-full sm:w-[90%] md:w-[45%] lg:w-[400px]
                hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                        >
                            <h2 className="text-xl sm:text-2xl font-semibold mb-6 font-[Roboto] text-[#d7a94b]">
                                {tech.category}
                            </h2>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                                {tech.items.map((item, i) => (
                                    <div
                                        key={i}
                                        className="border border-gray-200 rounded-xl p-4 sm:p-5
                            flex flex-col items-center gap-3
                            hover:border-[#d7a94b] hover:text-[#d7a94b]
                            transition-all duration-300"
                                    >
                                        <div>{item.icon}</div>
                                        <span className="font-medium text-center text-sm sm:text-base">
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};