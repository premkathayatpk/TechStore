import React from 'react';

const About = () => {
  return (
    <div className="bg-white">
      {/* --- Header Section --- */}
      <section className="bg-amber-600 py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Our Mission</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
          Empowering the next generation of developers and tech enthusiasts in Nepal 
          by providing world-class hardware and education management tools.
        </p>
      </section>

      {/* --- Story Section --- */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Built by Developers, For Developers</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              What started as a small project in the heart of Kathmandu has grown into a 
              comprehensive ecosystem for tech professionals. We noticed a gap in the 
              market: the difficulty of finding genuine, high-end development gear with 
              reliable local support.
            </p>
            <p>
              Whether you are a student at <strong>NEPTECH Academy</strong> or a professional 
              at a top IT firm, we understand your requirements. Our platform isn't just 
              about selling products; it's about supporting the MERN stack developers, 
              the AI researchers, and the creative designers building Nepal's digital future.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-video bg-gray-100 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
             {/* Replace with an image of your team or office */}
             <div className="flex items-center justify-center h-full text-gray-400 font-medium italic">
                
             </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-100 rounded-full -z-10"></div>
        </div>
      </section>

      {/* --- Values Section --- */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Us?</h2>
            <p className="text-gray-500 mt-2">The core principles that drive our daily operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Local Expertise",
                desc: "Headquartered in Kathmandu, we understand the local IT landscape and provide tailored solutions for Nepali businesses.",
                icon: "📍"
              },
              {
                title: "Quality First",
                desc: "Every product, from the iPhone 15 to development laptops, undergoes a rigorous quality check before reaching you.",
                icon: "⭐"
              },
              {
                title: "Community Driven",
                desc: "We support local IT internships and training programs to help bridge the skills gap in the industry.",
                icon: "🤝"
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-amber-200 transition-colors">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Want to work with us?</h2>
        <p className="text-gray-500 mb-8">We are always looking for passionate partners and interns.</p>
        <button className="bg-gray-900 text-white px-10 py-4 rounded-full font-bold hover:bg-black transition-all active:scale-95 shadow-xl">
          Contact Our Team
        </button>
      </section>
    </div>
  );
};

export default About;