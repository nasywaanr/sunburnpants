import React from "react";

export default function LoginSunburnPants() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2f2f2f]">
      <div className="bg-[#d9d6d6] w-[90%] max-w-[900px] py-16 px-5 flex justify-center rounded">
        <div className="bg-white w-full max-w-[420px] p-10 rounded-xl text-center shadow-lg">
          <h1 className="text-2xl font-extrabold tracking-wide mb-8 leading-tight">
            SUNBURN<br />PANTS
          </h1>

          <div className="text-left text-sm mb-2 text-gray-800">Sign in</div>

          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-black"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-md bg-[#d9d6d6] text-sm hover:bg-[#c8c5c5] transition"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
