"use client";

import { useState } from "react";

export default function Home() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");

  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);

  const generatePassword = () => {
    let chars = "";

    if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+[]{}<>?/";

    if (!chars) {
      alert("Select at least one option");
      return;
    }

    let pass = "";

    for (let i = 0; i < length; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }

    setPassword(pass);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900 text-white px-4">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-2">
          🔐 Password Generator
        </h1>
        <p className="text-center text-gray-300 mb-6 text-sm">
          Create strong & secure passwords instantly
        </p>

        {/* Password Box */}
        <div className="bg-black/30 p-3 rounded-lg flex justify-between items-center mb-4">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Generated password..."
            className="bg-transparent outline-none w-full text-sm"
          />
          <button
            onClick={copyPassword}
            className="ml-2 text-xs bg-green-500 hover:bg-green-600 px-3 py-1 rounded-md"
          >
            Copy
          </button>
        </div>

        {/* Length */}
        <div className="mb-4">
          <label className="text-sm">
            Length: <span className="font-bold">{length}</span>
          </label>

          <input
            type="range"
            min="6"
            max="30"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full accent-purple-500"
          />
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2 text-sm mb-5">

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={uppercase} onChange={() => setUppercase(!uppercase)} />
            Uppercase
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={lowercase} onChange={() => setLowercase(!lowercase)} />
            Lowercase
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={numbers} onChange={() => setNumbers(!numbers)} />
            Numbers
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={symbols} onChange={() => setSymbols(!symbols)} />
            Symbols
          </label>

        </div>

        {/* Button */}
        <button
          onClick={generatePassword}
          className="w-full py-2 rounded-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition"
        >
          Generate Password
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Made with Next.js 🚀
        </p>

      </div>
    </div>
  );
}