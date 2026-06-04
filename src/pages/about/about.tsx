import { Form } from "../../components/contactForm";
import { Services } from "../../components/services";
import { Experience } from "./experience";

export const About = () => {
    return (
        <>
            <div className="max-w-4xl mx-auto text-center my-16 px-6">

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                    Hi, I'm <span className="text-[#d7a94b]">Zarfa Masood</span>
                </h1>

                <p className="mt-6 text-lg leading-relaxed text-gray-600">
                    I'm a <span className="font-semibold text-gray-800 underline decoration-[#d7a94b] italic">MERN Stack Developer </span>
                    passionate about building scalable, modern, and user-friendly web applications.
                    I combine strong development expertise with clean UI/UX principles to create
                    digital solutions that not only perform reliably but also deliver exceptional
                    user experiences.
                </p>

                {/* Contact Info */}
                <div className="mt-10 grid gap-6 md:grid-cols-3">

                    <div className="bg-gray-300 rounded-2xl p-6 shadow-md transition duration-300 hover:shadow-xl">
                        <h3 className="font-semibold text-[#d7a94b] text-lg">
                            WhatsApp
                        </h3>

                        <p className="mt-2 text-gray-700">
                            +92 317 4945496
                        </p>
                    </div>

                    <div className="bg-gray-300 rounded-2xl p-6 shadow-md transition duration-300 hover:shadow-xl">
                        <h3 className="font-semibold text-[#d7a94b] text-lg">
                            Email
                        </h3>

                        <p className="mt-2 text-gray-700 break-all">
                            zarfamasood924@gmail.com
                        </p>
                    </div>

                    <div className="bg-gray-300 rounded-2xl p-6 shadow-md transition duration-300 hover:shadow-xl">
                        <h3 className="font-semibold text-[#d7a94b] text-lg">
                            Location
                        </h3>

                        <p className="mt-2 text-gray-700">
                            Lahore, Pakistan
                        </p>
                    </div>

                </div>
            </div>
            <Experience />
            <Services />
            <Form />
        </>
    );
};