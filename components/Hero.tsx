
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-emerald-900 text-white py-16 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 bg-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Professional Landscape Tool
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Visualize Your Dream <br/>
            <span className="text-emerald-400">Outdoor Oasis</span>
          </h1>
          <p className="text-lg text-emerald-100 mb-8 max-w-lg">
            Upload a photo of your current property and describe your vision. 
            Our AI generates a photorealistic preview of your landscaping project instantly.
          </p>
        </div>
      </div>
      
      {/* Decorative SVG */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#ffffff" d="M47.5,-51.7C61.4,-41.2,72.4,-25.2,74.5,-8.3C76.6,8.6,69.8,26.4,58.4,40.1C46.9,53.8,30.8,63.5,13.8,67.1C-3.2,70.8,-21.2,68.5,-37.2,60.1C-53.1,51.7,-67.1,37.3,-71.8,20.4C-76.6,3.4,-72.1,-16.1,-61.7,-30.7C-51.4,-45.3,-35.1,-55,-19.4,-59.5C-3.6,-64.1,11.5,-63.5,26.1,-59.6C40.6,-55.8,54.6,-48.7,47.5,-51.7Z" transform="translate(100 100)" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
