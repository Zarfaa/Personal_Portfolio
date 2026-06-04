import { Link } from "react-router-dom";

export const Services = () => {
    const services = [
        {
            title: "Full Stack Development",
            desc: "Building scalable MERN applications with clean architecture, APIs, and responsive UI.",
        },
        {
            title: "Frontend Development",
            desc: "Modern React interfaces with Tailwind, animations, and performance optimization.",
        },
        {
            title: "Backend Development",
            desc: "REST APIs, authentication systems, database design, and scalable server logic.",
        },
    ];

    return (
        <div className="flex flex-col items-center mt-10 px-4 mb-6">

            <h1 className="text-center text-5xl font-bold font-[Roboto] underline underline-offset-4 decoration-[#d7a94b]">
                Services
            </h1>

            <span className="text-center mb-10 text-gray-600">
                Professional services I provide
            </span>

            {/* Cards container */}
            <div className="flex flex-wrap justify-center gap-6">

                {services.map((service, index) => (
                    <div
                        key={index}
                        className="bg-gray-300 rounded-lg shadow-md p-6 w-[360px]
              transition-all duration-300 ease-out
              hover:-translate-y-2 hover:shadow-xl"
                    >

                        {/* Header */}
                        <div className="flex items-center justify-between mb-4">
                            <h1 className="text-xl font-semibold underline underline-offset-4 decoration-[#d7a94b]">
                                {service.title}
                            </h1>

                            <Link
                                to="/services"
                                className="text-sm font-medium text-[#d7a94b] border border-[#d7a94b] px-3 py-1 rounded-md
                hover:bg-[#d7a94b] hover:text-black transition"
                            >
                                View More
                            </Link>
                        </div>

                        {/* Description */}
                        <p className="text-gray-800 text-sm leading-relaxed">
                            {service.desc}
                        </p>
                    </div>
                ))}

            </div>
        </div>
    );
};