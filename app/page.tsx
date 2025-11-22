"use client";

import { useState } from "react";

export default function Home() {
  const [targetUrl, setTargetUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetUrl }),
    });

    const data = await res.json();
    setShortUrl(data.shortUrl);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">
     TinyLink URL Shortener
     </h1>

      
      <form onSubmit={handleSubmit} className="w-full max-w-lg flex gap-3">
  <input
  suppressHydrationWarning
  type="text"
  placeholder="Enter your long URL..."
  value={targetUrl}
  onChange={(e) => setTargetUrl(e.target.value)}
  className="flex-1 p-3 border border-gray-300 rounded-lg text-black placeholder-gray-500"
/>


  <button
    suppressHydrationWarning
    type="submit"
    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
  >
    Shorten
  </button>
</form>


{shortUrl && (
  <div className="mt-6 flex items-center gap-3 text-lg text-black">
    Shortened URL:
    <a href={shortUrl} className="text-blue-600 underline font-semibold" target="_blank">
      {shortUrl}
    </a>

    <button
      onClick={() => navigator.clipboard.writeText(shortUrl)}
      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 text-sm"
    >
      Copy
    </button>
  </div>
)}


    </div>
  );
}
