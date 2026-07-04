import hotelImg from "../assets/projects/hotel-booking.png";
import retailImg from "../assets/projects/retail-dashboard.png";
import diseaseImg from "../assets/projects/disease-analysis.png";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Hotel Booking Analytics",
      image: hotelImg,
      description:
        "Analyzed hotel booking data to identify booking trends, cancellation patterns, customer behavior, and revenue insights through interactive Power BI dashboards.",
      tech: "Python • SQL • Power BI • PostgreSQL",
      github: "https://github.com/dkkarthick2211",
      dashboard: "#",
    },
    {
      title: "Omnichannel Retail Sales & Inventory Analytics",
      image: retailImg,
      description:
        "Developed an interactive dashboard to monitor sales, inventory, customer behavior, and KPIs across multiple retail channels.",
      tech: "Python • SQL • Power BI • Excel",
      github: "https://github.com/dkkarthick2211",
      dashboard: "#",
    },
    {
      title: "Healthcare & Chronic Disease Prediction",
      image: diseaseImg,
      description:
        "Built machine learning models to predict chronic disease risk using Electronic Health Records and visualized insights with Power BI.",
      tech: "Python • PostgreSQL • Scikit-learn • Power BI",
      github: "https://github.com/dkkarthick2211",
      dashboard: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-800 text-white py-20"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-slate-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-cyan-500/40"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4 leading-7">
                  {project.description}
                </p>

                <p className="text-cyan-300 text-sm mb-6">
                  <strong>Tech Stack:</strong> {project.tech}
                </p>

                <div className="flex gap-3">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg font-semibold"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.dashboard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-cyan-500 hover:bg-cyan-500 px-4 py-2 rounded-lg font-semibold"
                  >
                    Dashboard
                  </a>

                </div>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;