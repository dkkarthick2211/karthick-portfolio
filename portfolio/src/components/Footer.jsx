import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-8 text-center">

        <h2 className="text-2xl font-bold text-cyan-400 mb-3">
          Karthick K
        </h2>

        <p className="text-gray-400 mb-6">
          Data Analyst | Power BI Developer | SQL | Python | Machine Learning
        </p>

        <div className="flex justify-center gap-8 text-3xl mb-6">

          <a
            href="https://github.com/dkkarthick2211"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/karthick-k-934a80282"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:kkarthick22112001@gmail.com"
            className="hover:text-cyan-400"
          >
            <FaEnvelope />
          </a>

        </div>

        <hr className="border-gray-700 mb-6" />

        <p className="text-gray-500">
          © 2026 Karthick K. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;