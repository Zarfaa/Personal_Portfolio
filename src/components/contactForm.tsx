export const Form = () => {
    return (
        <section className="min-h-screen bg-gray-100 px-4 py-16">

            {/* Heading */}
            <div className="mb-10 text-center">
                <h2 className="text-5xl font-bold font-[Roboto] underline underline-offset-4 decoration-[#d7a94b]">
                    Contact Me
                </h2>

                <p className="mt-4 text-gray-500 text-lg">
                    Have a project or question? Send me a message.
                </p>
            </div>

            {/* Form Container */}
            <div className="flex justify-center">
                <form
                    name="contact"
                    method="POST"
                    action="/"
                    data-netlify="true"
                    data-netlify-honeypot="bot-field"
                    className="w-full max-w-2xl bg-gray-300 shadow-2xl rounded-2xl p-8 space-y-6 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
                >

                    <input type="hidden" name="form-name" value="contact" />
                    <input type="hidden" name="bot-field" />

                    {/* Full Name */}
                    <div>
                        <label
                            htmlFor="full-name"
                            className="block text-sm font-semibold text-gray-700"
                        >
                            Full Name
                        </label>

                        <input
                            id="full-name"
                            type="text"
                            name="full-name"
                            placeholder="Enter your full name"
                            autoComplete="name"
                            required
                            className="mt-2 w-full rounded-xl border border-white px-4 py-3 text-gray-900 outline-none transition-all duration-300 focus:border-[#d7a94b] focus:ring-4 focus:ring-[#d7a94b]/20"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-700"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                            className="mt-2 w-full rounded-xl border border-white px-4 py-3 text-gray-900 outline-none transition-all duration-300 focus:border-[#d7a94b] focus:ring-4 focus:ring-[#d7a94b]/20"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label
                            htmlFor="message"
                            className="block text-sm font-semibold text-gray-700"
                        >
                            Message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            placeholder="Write your message..."
                            required
                            className="mt-2 w-full rounded-xl border border-white px-4 py-3 text-gray-900 outline-none transition-all duration-300 focus:border-[#d7a94b] focus:ring-4 focus:ring-[#d7a94b]/20 resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full rounded-xl bg-[#d7a94b] px-6 py-3 text-lg font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#bf933f] active:scale-[0.98]"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
};