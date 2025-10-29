export default function Services() {
  const cards = [
    { title: "Development", emoji: "💻", desc: "Full‑stack web apps with Next.js." },
    { title: "Design", emoji: "🎨", desc: "Clean, accessible UI & UX." },
    { title: "Problem Solving", emoji: "⚙️", desc: "Debugging and performance." },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-semibold tracking-tight mb-8">Services</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-black/10 bg-white/70 p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-3xl mb-2">{c.emoji}</div>
            <h3 className="font-medium mb-1">{c.title}</h3>
            <p className="text-sm text-gray-700">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


