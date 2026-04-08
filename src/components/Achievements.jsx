import { portfolio } from '../data/portfolio';

const typeStyles = {
  Hackathon: 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200',
  Technical: 'bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200',
  Communication: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200',
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section-padding bg-gray-50 dark:bg-gray-800/50"
      aria-labelledby="achievements-heading"
    >
      <div className="container-wide">
        <h2
          id="achievements-heading"
          className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-12"
        >
          Achievements & Hackathons
        </h2>
        <ul className="space-y-4" role="list">
          {portfolio.achievements.map((item, index) => (
            <li
              key={index}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 hover:shadow-sm transition-shadow"
            >
              <span
                className={`inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold ${typeStyles[item.type] || typeStyles.Technical}`}
              >
                {item.type}
              </span>
              <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
