import React from "react";

export function PaymentConfirmation() {
  return (
    <div className="min-h-screen bg-[#2f2f2f] flex items-center justify-center">
      <div className="bg-white w-[90%] max-w-[600px] rounded-xl p-8">
        <h2 className="text-xl font-semibold text-center mb-6">Payment Confirmation</h2>

        <div className="flex items-center gap-4 mb-6">
          <img src="/pants.png" alt="product" className="w-16" />
          <div>
            <p className="font-medium">Sunburn BFS - Deep Blue Wash</p>
            <p className="text-sm text-gray-500">Rp. 350.000 · Size L</p>
          </div>
        </div>

        <div className="space-y-3">
          <input className="input" placeholder="Full Name" />
          <input className="input" placeholder="Email" />
          <div className="flex gap-3">
            <input className="input flex-1" placeholder="City" />
            <input className="input flex-1" placeholder="Kode Pos" />
          </div>
          <input className="input" placeholder="Address" />
          <input className="input" placeholder="Phone" />

          <select className="input">
            <option>Cash / COD</option>
            <option>Transfer Bank</option>
          </select>
        </div>

        <div className="flex justify-between items-center mt-6">
          <p className="font-medium">Total Payment</p>
          <p className="font-semibold text-green-600">IDR 350.000</p>
        </div>

        <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg">
          Confirmation
        </button>
      </div>
    </div>
  );
}

export function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-[#2f2f2f] flex items-center justify-center">
      <div className="bg-white w-[90%] max-w-[600px] rounded-xl p-8">
        <h2 className="text-xl font-semibold text-center mb-6">Payment Success!</h2>

        <div className="bg-gray-100 rounded-lg p-4 mb-4">
          <div className="flex justify-between text-sm">
            <span>Transaction ID</span>
            <span className="font-medium">3UNIK32011</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span>Transaction Date</span>
            <span>20 November 2024 20.20</span>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-4 mb-4">
          <p className="font-medium mb-3">Product</p>
          <div className="flex items-center gap-4">
            <img src="/pants.png" alt="product" className="w-14" />
            <div className="flex-1">
              <p className="text-sm">Sunburn BFS - Blue Deep Wash</p>
              <p className="text-xs text-gray-500">Size L</p>
            </div>
            <div className="text-right text-sm">
              <p>$299</p>
              <p>$99</p>
            </div>
          </div>

          <div className="flex justify-between text-sm mt-3">
            <span>Subtotal Items</span>
            <span>$398</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Admin Fee</span>
            <span>$10</span>
          </div>
        </div>

        <div className="flex justify-between font-medium mb-4">
          <span>Total Payment</span>
          <span className="text-green-600">IDR 350.000</span>
        </div>

        <div className="flex justify-between text-sm mb-6">
          <span>Payment Method</span>
          <span>Cash</span>
        </div>

        <button className="w-full bg-black text-white py-3 rounded-lg">
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
