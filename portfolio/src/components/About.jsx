function About() {
  return (
    <section
      id="about"
      className="bg-slate-800 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-10">
          About Me
        </h2>

        <div className="bg-slate-900 rounded-2xl p-10 shadow-lg">

          <p className="text-lg leading-8 text-gray-300">
            Hello! I'm <span className="text-cyan-400 font-semibold">Karthick K Kanagaraj</span>,
            a passionate Data Analyst with practical experience in SQL, Python,
            Power BI, PostgreSQL, Excel, and Machine Learning.
          </p>

          <br />

          <p className="text-lg leading-8 text-gray-300">
            I enjoy transforming raw data into meaningful business insights by
            performing data cleaning, exploratory data analysis (EDA), SQL
            analysis, dashboard development, and predictive modeling.
          </p>

          <br />

          <p className="text-lg leading-8 text-gray-300">
            My goal is to build intelligent dashboards and analytics solutions
            that help organizations make data-driven decisions and solve real
            business problems.
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;