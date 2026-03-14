"use client";

import { useState } from "react";

const templates: { name: string; path: string; params: Record<string, string> }[] = [
  {
    name: "Default",
    path: "/api/og",
    params: { title: "My Awesome Project", subtitle: "Built with Next.js", site: "example.com", theme: "dark" },
  },
  {
    name: "Blog Post",
    path: "/api/og/blog",
    params: { title: "How to Build OGP Images", author: "John Doe", date: "2026-03-14", category: "Tutorial", readTime: "5 min read" },
  },
  {
    name: "Social (Blue)",
    path: "/api/og/social",
    params: { title: "Launch Day", description: "We're live! Check it out.", emoji: "🚀", gradient: "blue" },
  },
  {
    name: "Social (Green)",
    path: "/api/og/social",
    params: { title: "Open Source", description: "Free forever. MIT licensed.", emoji: "💚", gradient: "green" },
  },
];

function buildUrl(path: string, params: Record<string, string>) {
  const sp = new URLSearchParams(params);
  return `${path}?${sp.toString()}`;
}

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  const t = templates[selected];
  const url = buildUrl(t.path, t.params);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold">OGP Generator</h1>
      <p className="mb-8 text-gray-400">
        Dynamic Open Graph images via <code className="text-blue-400">@vercel/og</code> Edge Runtime API.
      </p>

      <div className="mb-6 flex gap-2">
        {templates.map((t, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`rounded-lg px-4 py-2 text-sm ${
              i === selected
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="OGP Preview" className="w-full" />
      </div>

      <div className="mt-4 rounded-lg bg-gray-900 p-4">
        <p className="mb-2 text-xs text-gray-500">API URL:</p>
        <code className="break-all text-sm text-green-400">{url}</code>
      </div>

      <div className="mt-4 rounded-lg bg-gray-900 p-4">
        <p className="mb-2 text-xs text-gray-500">HTML meta tag:</p>
        <code className="break-all text-sm text-yellow-400">
          {`<meta property="og:image" content="https://your-domain.com${url}" />`}
        </code>
      </div>
    </div>
  );
}
