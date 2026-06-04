import ProVentureLogo from "../../assets/proventure-logo.png"
import PieCyferLogo from "../../assets/piecyfer_logo.png"

export const Experience = () => {
    return (
        <>
            <div className="flex flex-col items-center mt-6">
                <h1 className="text-center text-5xl font-bold font-[Roboto] underline underline-offset-4 decoration-[#d7a94b] ">Experience</h1>
                <span className="text-center mb-6">My professional journey and work experience</span>
                <div className="flex gap-6 mt-6 mb-6">
                    <div className="bg-gray-300 rounded-lg shadow-md p-6 w-[420px] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">

                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <img src={PieCyferLogo} className="w-10 h-10" />
                                <h1 className="text-xl font-semibold underline underline-offset-4 decoration-[#d7a94b]">
                                    PieCyfer
                                </h1>
                            </div>

                            <span className="text-gray-700 text-lg">↗</span>
                        </div>

                        <div className="space-y-3">
                            <div>
                                <h2 className="font-semibold text-gray-900">Associate Software Engineer</h2>
                                <p className="text-sm text-gray-600">June 2024 – Dec 2024</p>
                            </div>

                            <div>
                                <h2 className="font-semibold text-gray-900">MERN Stack Intern</h2>
                                <p className="text-sm text-gray-600">Mar 2024 – May 2024</p>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500">Lahore</span>
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500">Onsite</span>
                        </div>

                    </div>

                    <div className="bg-gray-300 rounded-lg shadow-md p-6 w-[420px] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">

                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <img src={ProVentureLogo} className="w-10 h-10" />
                                <h1 className="text-xl font-semibold underline underline-offset-4 decoration-[#d7a94b]">
                                    ProVenture
                                </h1>
                            </div>

                            <span className="text-gray-700 text-lg">↗</span>
                        </div>

                        <div className="space-y-3">
                            <div>
                                <h2 className="font-semibold text-gray-900">MERN Stack Developer</h2>
                                <p className="text-sm text-gray-600">Jan 2025 – April 2026</p>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500">UAE</span>
                            <span className="text-xs px-3 py-1 rounded-full border border-gray-500">Remote</span>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
};