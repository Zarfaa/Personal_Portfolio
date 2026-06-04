import { FaUpwork, FaLinkedin } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";

export const Footer = () => {
  return (
    <>
      {/* Changed to semantic footer tag, keeping your signature branding background color */}
      <footer className="w-full bg-[#d7a94b] border-t border-white/10 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* 
            Flex container centered both vertically (items-center) 
            and horizontally (justify-center) 
          */}
          <div className="flex h-20 flex-col sm:flex-row items-center justify-between py-4 gap-4">

            <div className="flex space-x-4">
              <a
                href="https://www.upwork.com/freelancers/~010e5154dac4fdfe2b"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/5 transition-all"
              >
                <FaUpwork size={18} />
                Upwork
              </a>

              <a
                href="https://www.linkedin.com/in/zarfa-masood/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/5 transition-all"
              >
                <FaLinkedin size={18} />
                LinkedIn
              </a>

              <a
                href="https://www.fiverr.com/sellers/zarfamasood/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/5 transition-all"
              >
                <SiFiverr size={18} />
                Fiverr
              </a>
            </div>

            {/* Right Side: Copyright tracking boundary */}
            <div className="text-xs text-white font-medium">
              &copy; {new Date().getFullYear()} Zarfa. All rights reserved.
            </div>

          </div>
        </div>
      </footer>
    </>
  );
};