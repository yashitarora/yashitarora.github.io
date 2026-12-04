export const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="site-wrap section-spacing">
    <h2 id="experience-title" className="gradient-heading section-title text-center">Experience</h2>
    <article className="experience-card mt-7 grid gap-6 rounded-xl border border-[#442a6880] bg-[#100925b0] p-6 md:grid-cols-[1fr_1.7fr] md:p-9">
      <div>
        <p className="text-sm font-medium text-purple-200">Summer 2026</p>
        <h3 className="mt-2 text-2xl font-semibold">AI/ML Intern</h3>
        <p className="mt-1 text-gray-300">NES Technologies Pvt Ltd</p>
      </div>
      <div className="space-y-3 text-gray-300">
        <p>Reduced short-term electricity load forecasting MAPE from <strong className="text-white">11.84% to 6.23%</strong> using lag, rolling-window, and weather features.</p>
        <p>Used time-ordered validation and adaptive holdouts for short time series. Built a workflow for prioritizing unusual meter events using event duration and co-occurrence.</p>
      </div>
    </article>
  </section>
);
