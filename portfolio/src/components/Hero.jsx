import profile from "../assets/profile.jpeg";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-xl mb-2">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mb-4">
            Karthick K
          </h1>

          <h2 className="text-3xl text-gray-300 mb-6">
            Data Analyst | Power BI Developer | SQL Enthusiast
          </h2>

          <p className="text-gray-400 text-lg leading-8 mb-8">
            Passionate Data Analyst with hands-on experience in
            Power BI, SQL, Python, Excel, and Machine Learning.
            I build interactive dashboards and transform data
            into meaningful business insights.
          </p>

          <div className="flex gap-5">
            <a
             href="/Karthick_Resume.pdf"
             download
             className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold"
            >
              Download Resume
            </a>

            <a
              href="mailto:karthickk@example.com"
              className="border border-cyan-500 hover:bg-cyan-500 px-6 py-3 rounded-xl font-semibold transition duration-300"
       >
              Contact Me
             </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={profile}
            alt="Profile"
            className="w-96 rounded-full border-4 border-cyan-500 shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;