import ProVentureLogo from "../../assets/proventure-logo.png"
import PieCyferLogo from "../../assets/piecyfer_logo.png"

export const Experience = () => {
    return (
        <>
            <div className="flex flex-col items-center mt-12 px-4">
                <h1 className="text-center text-3xl md:text-5xl font-bold font-[Roboto] underline underline-offset-4 decoration-[#d7a94b]">
                    Experience
                </h1>
                <p className="text-center mt-2 text-sm md:text-base text-gray-600">
                    My professional journey and work experience
                </p>

                <div className="flex flex-col md:flex-row gap-6 mt-8 w-full justify-center items-center md:items-stretch">
                    <div className="bg-gray-300 rounded-lg shadow-md p-6 w-full max-w-[420px] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <img src={PieCyferLogo} alt="PieCyfer Logo" className="w-10 h-10 object-contain" />
                                    <h1 className="text-xl font-semibold underline underline-offset-4 decoration-[#d7a94b]">
                                        PieCyfer
                                    </h1>
                                </div>
                                <span className="text-gray-700 text-lg">↗</span>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h2 className="font-semibold text-gray-900 leading-snug">Associate Software Engineer</h2>
                                    <p className="text-xs md:text-sm text-gray-600">June 2024 – Dec 2024</p>
                                </div>
                                <div>
                                    <h2 className="font-semibold text-gray-900 leading-snug">MERN Stack Intern</h2>
                                    <p className="text-xs md:text-sm text-gray-600">Mar 2024 – May 2024</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-6">
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500 font-medium text-gray-700">Lahore</span>
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500 font-medium text-gray-700">Onsite</span>
                        </div>
                    </div>

                    {/* Card 2: ProVenture */}
                    <div className="bg-gray-300 rounded-lg shadow-md p-6 w-full max-w-[420px] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <img src={ProVentureLogo} alt="ProVenture Logo" className="w-10 h-10 object-contain" />
                                    <h1 className="text-xl font-semibold underline underline-offset-4 decoration-[#d7a94b]">
                                        ProVenture
                                    </h1>
                                </div>
                                <span className="text-gray-700 text-lg">↗</span>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h2 className="font-semibold text-gray-900 leading-snug">MERN Stack Developer</h2>
                                    <p className="text-xs md:text-sm text-gray-600">Jan 2025 – April 2026</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-6">
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500 font-medium text-gray-700">UAE</span>
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500 font-medium text-gray-700">Remote</span>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};