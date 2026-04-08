import { portfolio } from '../data/portfolio';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="section-padding min-h-[85vh] flex flex-col justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800/50"
      aria-labelledby="hero-heading"
    >

      
      <div className="container-narrow text-center animate-fade-in">
        <img
          src="/profile.png"
          alt={`${portfolio.name}`}
          className="w-48 h-48 sm:w-60 sm:h-60 mx-auto rounded-full object-cover border-4 border-primary-200 dark:border-primary-700 shadow-lg mb-6"
        />
        <h1
          id="hero-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight"
        >
          {portfolio.name}
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-primary-600 dark:text-primary-400 font-medium">
          {portfolio.title}
        </p>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {portfolio.intro}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-white bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 transition-colors shadow-sm"
          >
            View Projects
          </button>
          <a
            href={portfolio.resumeUrl}
            download
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
