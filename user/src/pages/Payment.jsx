import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import CryptoJS from "crypto-js";

function Payment() {
  const { state } = useLocation();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Fallback if state is missing (prevents crashes)
  if (!state) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 font-bold">Invalid Session. Please go back to Cart.</p>
      </div>
    );
  }

  const { totalAmount, _id } = state;
  const transaction_uuid = _id;
  const product_code = "EPAYTEST";
  const secretKey = "8gBm/:&EnhH.1/q";

  // eSewa v2 Signature Logic
  const message = `total_amount=${totalAmount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
  const hash = CryptoJS.HmacSHA256(message, secretKey);
  const signature = CryptoJS.enc.Base64.stringify(hash);

  const handlePayNow = () => {
    setIsRedirecting(true);
    // The form will submit automatically via the ref or standard button
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="bg-green-600 p-8 text-center text-white">
          
          <h1 className="text-2xl font-bold">Payment Checkout</h1>
          <p className="text-gray-200 text-sm mt-1">Order #{_id.slice(-6).toUpperCase()}</p>
        </div>

        {/* Payment Summary */}
        <div className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-gray-600">
              <span>Amount</span>
              <span className="font-semibold text-gray-900">Rs. {totalAmount}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600">
              <span>Service Charge</span>
              <span className="font-semibold text-green-600">Rs. 0</span>
            </div>
            <div className="border-t border-dashed pt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total to Pay</span>
              <span className="text-2xl font-black text-amber-600">Rs. {totalAmount}</span>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
            <div className="text-blue-500 font-bold">ℹ️</div>
            <p className="text-xs text-blue-700 leading-relaxed">
              You will be redirected to **eSewa's Secure Payment Gateway** to complete your transaction.
            </p>
          </div>

          {/* eSewa Form */}
          <form
            action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
            method="POST"
            onSubmit={handlePayNow}
          >
            {/* Hidden Fields for Security & Clean UI */}
            <input type="hidden" name="amount" value={totalAmount} />
            <input type="hidden" name="tax_amount" value="0" />
            <input type="hidden" name="total_amount" value={totalAmount} />
            <input type="hidden" name="transaction_uuid" value={transaction_uuid} />
            <input type="hidden" name="product_code" value={product_code} />
            <input type="hidden" name="product_service_charge" value="0" />
            <input type="hidden" name="product_delivery_charge" value="0" />
            <input type="hidden" name="success_url" value="http://localhost:5173/success" />
            <input type="hidden" name="failure_url" value="http://localhost:5173/failure" />
            <input type="hidden" name="signed_field_names" value="total_amount,transaction_uuid,product_code" />
            <input type="hidden" name="signature" value={signature} />

            <button
              type="submit"
              disabled={isRedirecting}
              className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg transition-all active:scale-95 flex items-center justify-center gap-3 ${
                isRedirecting ? "bg-gray-400 cursor-not-allowed" : "bg-[#60bb46] hover:bg-[#52a13c]"
              }`}
            >
              {isRedirecting ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                  Redirecting...
                </>
              ) : (
                <>
                  Pay with eSewa
                </>
              )}
            </button>
          </form>

          <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest">
            Secure 256-bit SSL Encryption
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;