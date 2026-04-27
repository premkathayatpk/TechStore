import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Menu() {
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const getProduct = async () => {
    setIsLoading(true);
    try {
      let res = await fetch("http://localhost:9000/api/product/getProduct");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      // console.log(data)
      setProduct(data.products || []);
      setIsError(false);
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  // 1. Improved Loading State (Skeleton Loader)
  if (isLoading) {
    return (
      <div className="flex flex-wrap p-10 justify-center gap-8 bg-gray-50 min-h-screen">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="w-64 h-80 bg-gray-200 animate-pulse rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-800">Our Menu</h1>
          <p className="text-gray-500 mt-2">Discover our handcrafted selection</p>
        </header>

        {!isError && product?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {product.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate("/productDetail", { state: item })}
                className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={`http://localhost:9000/images/${item?.productImage}`}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-amber-600 shadow-sm">
                    ${item.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {item.description || "Freshly prepared with the finest ingredients."}
                  </p>
                  
                  <button className="mt-4 w-full py-2 bg-amber-50 text-amber-700 font-semibold rounded-lg group-hover:bg-amber-600 group-hover:text-white transition-all">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-400">
              {isError ? "Oops! Something went wrong." : "No products found."}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;