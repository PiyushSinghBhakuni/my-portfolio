import { portfolio } from '../data/portfolio';

const categoryLabels = {
  languages: 'Programming Languages',
  coreCS: 'Core CS',
  webBackend: 'Web / Backend',
  tools: 'Tools',
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding bg-gray-50 dark:bg-gray-800/50"
      aria-labelledby="skills-heading"
    >
      <div className="container-wide">
        <h2
          id="skills-heading"
          className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-12"
        >
          Skills
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(portfolio.skills).map(([key, items]) => (
            <div
              key={key}
              className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 p-6 shadow-sm hover:shadow-md dark:hover:shadow-gray-900/50 transition-shadow"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400 mb-4">
                {categoryLabels[key]}
              </h3>
              <ul className="space-y-2" role="list">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="text-gray-700 dark:text-gray-300 text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
