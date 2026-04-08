import { portfolio } from '../data/portfolio';

export default function About() {
  return (
    <section
      id="about"
      className="section-padding bg-white dark:bg-gray-900"
      aria-labelledby="about-heading"
    >
      <div className="container-narrow">
        <h2
          id="about-heading"
          className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white"
        >
          About Me
        </h2>
        <div className="mt-6 max-w-none">
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
            {portfolio.about}
          </p>
        </div>
      </div>
    </section>
  );
}
