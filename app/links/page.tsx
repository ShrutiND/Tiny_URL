"use client";

import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";


export default function LinksPage() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    fetch("/api/links")
      .then((res) => res.json())
      .then((data) => setLinks(data));
  }, []);

const chartData = links.map((link: any) => ({
  code: link.code,
  clicks: link.totalClicks,
}));


  // Convert UTC to IST format
  const formatToIST = (dateString: string | null) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true,
    });
  };

  const handleDelete = async (id: number) => {
  await fetch("/api/links", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });

  setLinks(links.filter((link: any) => link.id !== id));
};

const [search, setSearch] = useState("");



  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-6 text-black">Link Analytics Dashboard</h1>

      <input
  type="text"
  placeholder="Search by URL or code..."
  className="border p-3 w-full mb-6 rounded-lg text-black placeholder-gray-500"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>



      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-200 text-black font-bold">
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Original URL</th>
            <th className="border p-2">Clicks</th>
            <th className="border p-2">Created At</th>
            <th className="border p-2">Last Clicked</th>
            <th className="border p-2">Delete</th>

          </tr>
        </thead>

        

       <tbody>
   {links
    .filter((link: any) =>
      link.code.toLowerCase().includes(search) ||
      link.targetUrl.toLowerCase().includes(search)
    )
    .map((link: any) => (
      <tr key={link.id} className="text-center bg-white border text-black">
        <td className="border p-2 font-semibold">{link.code}</td>

        <td className="border p-2 text-blue-600 underline break-all">
          <a href={link.targetUrl} target="_blank">{link.targetUrl}</a>
        </td>

      <td className="border p-2 font-bold">{link.totalClicks}</td>
      <td className="border p-2">{formatToIST(link.createdAt)}</td>
      <td className="border p-2">{formatToIST(link.lastClickedAt)}</td>

      <td className="border p-2">
        <button
          onClick={() => handleDelete(link.id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>

        
        
      </table>

      <h2 className="text-2xl font-bold mt-10 mb-4 text-black">Clicks Overview</h2>

<ResponsiveContainer width="100%" height={300}>
  <BarChart data={chartData}>
    <XAxis dataKey="code" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="clicks" fill="#2563eb" />
  </BarChart>
</ResponsiveContainer>


      <div className="mt-6">
        <a href="/" className="text-blue-600 underline font-medium">
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
