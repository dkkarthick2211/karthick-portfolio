function Skills() {
  const skills = [
    "Python",
    "SQL",
    "Power BI",
    "PostgreSQL",
    "Excel",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Machine Learning",
    "Data Cleaning",
    "Exploratory Data Analysis (EDA)",
    "Tableau",
    "Git & GitHub",
    "Power Query",
    "Statistics",
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:bg-cyan-500 hover:text-black transition duration-300"
            >
              <h3 className="font-semibold text-lg">
                {skill}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;