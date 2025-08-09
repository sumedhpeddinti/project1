import React from 'react';

const CompanyLogos: React.FC = () => {
  const companies = [
    { name: 'million', delayClass: 'animate-fade-in-delay-0' },
    { name: 'tabler', delayClass: 'animate-fade-in-delay-0-1' },
    { name: 'solidas', delayClass: 'animate-fade-in-delay-0-2' },
    { name: 'starship', delayClass: 'animate-fade-in-delay-0-3' },
    { name: 'astro', delayClass: 'animate-fade-in-delay-0-4' }
  ];
  
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-400 mb-8">
          Join the maintainers and contributors to the<br />
          largest open-source projects on our website.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 opacity-60">
          {companies.map((company) => (
            <div
              key={company.name}
              className={`text-slate-300 font-semibold text-lg hover:text-white transition-colors duration-300 ${company.delayClass}`}
            >
              {company.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyLogos;