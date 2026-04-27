import { useEffect, useState } from "react";

function OrderHistory() {
  const [orderList, setOrderList] = useState([]);
  const [loading, setLoading] = useState(true);

  const getOrders = async () => {
    try {
      const response = await fetch("http://localhost:9000/api/order/getOrderById", {
        method: "GET",
        credentials: "include",
      });
      const result = await response.json();
      setOrderList(result.order || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-left">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Your Orders</h1>
          <p className="text-gray-500 mt-1">Track and manage your recent purchases</p>
        </header>

        {orderList.length > 0 ? (
          <div className="space-y-6">
            {orderList.map((order) => (
              <div
                key={order._id || `order-${index}`}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                {/* Order Header Block */}
                <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex gap-8">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Order Date</p>
                      <p className="text-sm font-semibold text-gray-700">
                        {new Date(order?.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Order ID</p>
                      <p className="text-sm font-mono text-gray-500">#{order._id.slice(-8).toUpperCase()}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter border ${
                      order?.paymentStatus === "paid"
                        ? "bg-green-50 text-green-600 border-green-100"
                        : "bg-amber-50 text-amber-600 border-amber-100"
                    }`}>
                      {order?.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* Items List */}
                <div className="p-6">
                  <div className="divide-y divide-gray-50">
                    {order?.items?.map((item) => (
                      <div key={item._id} className="py-4 flex items-center gap-5 first:pt-0 last:pb-0">
                        <img
                          src={`http://localhost:9000/images/${item?.productImage}`}
                          alt={item?.title}
                          className="w-16 h-16 object-cover rounded-xl bg-gray-100 flex-shrink-0"
                          onError={(e) => { e.target.src = "https://via.placeholder.com/150"; }}
                        />
                        <div className="flex-1">
                          <h2 className="font-bold text-gray-800 leading-tight">{item?.title}</h2>
                          <p className="text-sm text-gray-400 mt-1">Quantity: {item?.quantity || 1}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">Rs. {item?.price.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Summary */}
                <div className="bg-gray-50/30 px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                  <p className="text-sm text-gray-500">
                    Total Items: <span className="font-bold text-gray-700">{order?.totalItems}</span>
                  </p>
                  <p className="text-lg text-gray-900">
                    Total Amount: <span className="font-black text-amber-600 ml-1">Rs. {order?.totalAmount.toLocaleString()}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <span className="text-5xl mb-4 block">📦</span>
            <h2 className="text-xl font-bold text-gray-800">No orders yet</h2>
            <p className="text-gray-400 mt-2">When you buy something, it will appear here.</p>
            <button className="mt-6 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold">Start Shopping</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;