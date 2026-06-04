import profilePicture from '../assets/Hero_Image.png';
import Typewriter from 'typewriter-effect'
import { About } from './about/about';
import { Form } from '../components/contactForm';
import { Services } from '../components/services';
import { Experience } from './about/experience';

export const Home = ( ) => {
    return (
        <>
            <div className="flex flex-row items-center justify-center bg-[#d7a94b]  my-2 gap-10">
                <div className=" relative px-6 pt-14 lg:px-8">
                    <div className="max-w-3xl py-24 sm:py-32 lg:py-40">

                        <div className="mb-6 flex justify-start">
                            <div className="relative px-3 py-1 text-lg text-slate-500 font-medium">
                                Hi, I'm 
                            </div>
                        </div>

                        <div className="text-left">
                            <h1 className="text-5xl font-bold tracking-tight text-black">
                                <Typewriter
                                    options={{
                                        strings: ['Zarfa Masood'],
                                        autoStart: true,
                                        loop: true, // Set to true if you want it to erase and re-type infinitely
                                        delay: 30,   // Speed of typing in milliseconds (lower is faster)
                                        cursor: '|', // The blinking cursor character
                                    }}
                                />
                            </h1>

                            <p className="mt-6 text-lg font-medium text-pretty text-slate-600 dark:text-gray-400 sm:text-xl/8 max-w-2xl">
                                Full-Stack Engineer | Next.js · NestJS · Built Microservices-Based Platform with Monorepo Architecture | 2+ Years of Experience Delivering Scalable Software Solutions | Open to Product Engineering Roles
                            </p>

                            <div className="mt-10 flex items-center justify-start gap-x-6">
                                <a
                                    href="/resume.pdf"
                                    download
                                    className="rounded-full bg-black px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all"
                                >
                                    Download Resume
                                </a>
                                <a
                                    href="#projects"
                                    className="text-sm/6 font-semibold text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                >
                                    Know more <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="relative px-3 pt-14 lg:px-8">
                    <img src={profilePicture} alt="Hero Img" className="w-md h-2xl rounded-full" />
                </div>
            </div>
            <Experience />
            <Services />
            <Form />
        </>
    )
}