import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* --- Hero Section --- */}
      <section className="relative bg-gray-900 text-white py-20 px-6 lg:py-32">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6">
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
              Quality Tech <span className="text-amber-500">Delivered</span> to Your Door.
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl">
              From the latest iPhone 15 series to high-performance development gear. 
              Experience seamless shopping with local delivery across Nepal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => navigate('/menu')}
                className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-amber-900/20"
              >
                Shop the Collection
              </button>
              <button className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl border border-gray-700 transition-all">
                View Deals
              </button>
            </div>
          </div>

          {/* Optional: Hero Image Placeholder */}
          <div className="flex-1 hidden lg:block">
             <div className="relative w-full h-[400px] bg-gradient-to-br from-amber-500/20 to-transparent rounded-3xl border border-gray-800 flex items-center justify-center overflow-hidden">
                <span className="text-gray-700 text-8xl font-black opacity-10 uppercase tracking-tighter">Premium Tech</span>
                {/* You can place a high-quality product image here */}
             </div>
          </div>
        </div>
      </section>

      {/* --- Features / Stats Section --- */}
      <section className="py-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "🚚", title: "Fast Delivery", desc: "Flat Rs. 100 delivery within Kathmandu valley." },
            { icon: "🛡️", title: "Genuine Warranty", desc: "1-year authorized warranty on all electronics." },
            { icon: "💳", title: "Secure Payment", desc: "Pay via Khalti, Fonepay, or Cash on Delivery." }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm">
              <span className="text-4xl mb-4">{feature.icon}</span>
              <h3 className="font-bold text-gray-900 text-xl">{feature.title}</h3>
              <p className="text-gray-500 mt-2">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- Featured Categories --- */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Browse Categories</h2>
              <p className="text-gray-500">Top picks for your professional setup</p>
            </div>
            <button 
               onClick={() => navigate('/menu')}
               className="text-amber-600 font-bold hover:underline"
            >
              See all items →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Smartphones', 'Laptops', 'Accessories', 'Gaming'].map((cat) => (
              <div 
                key={cat}
                className="group relative h-64 bg-gray-100 rounded-3xl overflow-hidden cursor-pointer"
                onClick={() => navigate('/menu')}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold">{cat}</h3>
                  <span className="text-sm opacity-80">Explore Now</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer / CTA --- */}
      <footer className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Ready to upgrade your workflow?</h2>
          <p className="text-gray-500 mt-2 mb-8">Join thousands of developers in Nepal using our gear.</p>
          <div className="flex justify-center gap-6 text-gray-400 text-sm">
            <p>© 2026 TechStore Nepal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;