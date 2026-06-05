"use client";

import { useMemo, useState } from "react";
import { templateRegistry } from "@/lib/templates";

function buildUrl(path: string, params: Record<string, string>) {
  const sp = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value) sp.set(key, value);
  });

  return `${path}?${sp.toString()}`;
}

export default function HomePage() {
  const [selectedId, setSelectedId] = useState(templateRegistry[0].id);
  const template = templateRegistry.find((item) => item.id === selectedId) ?? templateRegistry[0];
  const [values, setValues] = useState<Record<string, Record<string, string>>>(
    Object.fromEntries(templateRegistry.map((item) => [item.id, item.defaults]))
  );

  const currentValues = values[template.id] ?? template.defaults;
  const url = useMemo(() => buildUrl(template.path, currentValues), [template.path, currentValues]);

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:flex-row">
        <section className="lg:w-[420px] lg:flex-none">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">OG Gen</p>
              <h1 className="mt-2 text-3xl font-black">Template editor</h1>
              <p className="mt-2 text-sm text-gray-400">Multi-template OG image generator for Vercel deployment and external project reuse.</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {templateRegistry.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-2xl border px-3 py-3 text-left transition ${
                    item.id === template.id
                      ? "border-blue-500 bg-blue-500/15 text-white"
                      : "border-white/10 bg-black/20 text-gray-300 hover:border-white/20 hover:bg-white/5"
                  }`}
                >
                  <span className="block text-sm font-semibold">{item.name}</span>
                  <span className="mt-1 block text-xs text-gray-400">{item.description}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {template.fields.map((field) => {
                const value = currentValues[field.key] ?? "";

                return (
                  <label key={field.key} className="block">
                    <span className="mb-2 block text-sm font-medium text-gray-200">{field.label}</span>
                    {field.type === "select" ? (
                      <select
                        value={value}
                        onChange={(event) => {
                          const nextValue = event.target.value;
                          setValues((prev) => ({
                            ...prev,
                            [template.id]: {
                              ...prev[template.id],
                              [field.key]: nextValue,
                            },
                          }));
                        }}
                        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none ring-0"
                      >
                        {field.options?.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea
                        value={value}
                        placeholder={field.placeholder}
                        rows={4}
                        onChange={(event) => {
                          const nextValue = event.target.value;
                          setValues((prev) => ({
                            ...prev,
                            [template.id]: {
                              ...prev[template.id],
                              [field.key]: nextValue,
                            },
                          }));
                        }}
                        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500"
                      />
                    ) : (
                      <input
                        value={value}
                        placeholder={field.placeholder}
                        onChange={(event) => {
                          const nextValue = event.target.value;
                          setValues((prev) => ({
                            ...prev,
                            [template.id]: {
                              ...prev[template.id],
                              [field.key]: nextValue,
                            },
                          }));
                        }}
                        className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500"
                      />
                    )}
                  </label>
                );
              })}
            </div>
          </div>
        </section>

        <section className="min-w-0 flex-1 space-y-4">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-2xl shadow-black/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="OG Preview" className="aspect-[1200/630] w-full bg-gray-900 object-cover" />
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Image URL</p>
              <code className="mt-3 block break-all text-sm text-green-400">{url}</code>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Meta tag</p>
              <code className="mt-3 block break-all text-sm text-yellow-400">{`<meta property="og:image" content="https://your-domain.com${url}" />`}</code>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
