import profilePicture from '../assets/Hero_Image.png';
import Typewriter from 'typewriter-effect'
import { Form } from '../components/contactForm';
import { Services } from '../components/services';
import { Experience } from './about/experience';
import { Link } from 'react-router-dom';

export const Home = () => {
    return (
        <>
            <div className="flex flex-col lg:flex-row items-center justify-center bg-[#d7a94b] px-4 py-12 md:py-20 gap-8 lg:gap-16 overflow-hidden">

                <div className="relative w-full max-w-3xl order-2 lg:order-1 px-4 lg:px-8">
                    <div className="py-4 md:py-12">

                        <div className="mb-4 flex justify-start">
                            <div className="relative text-base md:text-lg text-slate-600 font-semibold tracking-wide">
                                Hi, I'm
                            </div>
                        </div>

                        <div className="text-left">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-black min-h-[50px] md:min-h-[70px]">
                                <Typewriter
                                    options={{
                                        strings: ['Zarfa Masood'],
                                        autoStart: true,
                                        loop: true,
                                        delay: 30,
                                        cursor: '|',
                                    }}
                                />
                            </h1>

                            <p className="mt-4 text-base sm:text-lg md:text-xl font-medium text-pretty text-slate-700 max-w-2xl leading-relaxed">
                                Full-Stack Engineer | Next.js · NestJS · Built Microservices-Based Platform with Monorepo Architecture | 2+ Years of Experience Delivering Scalable Software Solutions | Open to Product Engineering Roles
                            </p>

                            <div className="mt-8 flex flex-wrap items-center justify-start gap-4">
                                <a
                                    href="/resume.pdf"
                                    download
                                    className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-neutral-800 transition-all text-center"
                                >
                                    Download Resume
                                </a>
                                <Link
                                    to="/about"
                                    className="text-sm font-semibold text-slate-700 hover:text-black transition-colors"
                                >
                                    Know more <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="relative order-1 lg:order-2 flex justify-center items-center mt-6 lg:mt-0">
                    <img
                        src={profilePicture}
                        alt="Hero Img"
                        className="w-56 h-56 sm:w-72 sm:h-72 lg:w-[400px] lg:h-[400px] object-cover rounded-full border-4 border-white/20 shadow-xl"
                    />
                </div>

            </div>

            <Experience />
            <Services />
            <Form />
        </>
    );
};