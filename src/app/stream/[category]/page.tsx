import { notFound } from "next/navigation";
import { findStreamByCategory, type Stream } from "@/data/streams";
import StreamCourseCard from "@/components/StreamCourseCard";

export default async function StreamPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const stream = findStreamByCategory(category);

  if (!stream) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-slate-200 px-6 py-4">
        <a
          href="/"
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-600 hover:text-indigo-700 cursor-interactive"
        >
          <span aria-hidden>←</span> Back to paths
        </a>
      </nav>

      <main className="flex-1 px-6 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded border border-slate-300 px-3 py-1 mb-10 font-mono text-[11px] uppercase tracking-wider text-slate-600">
            <span
              style={{
                backgroundColor: stream.accent + "20",
                color: stream.accent,
              }}
              className="flex h-2 w-2 rounded-full"
            />
            {stream.name}
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 mb-4 sm:text-4xl">
            {stream.name}
          </h1>
          <p className="text-lg leading-relaxed text-slate-600 mb-12 max-w-2xl">
            {stream.tagline}
          </p>

          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600 mb-8">
            Degrees &amp; programs
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stream.courses.map((course, index) => (
              <StreamCourseCard
                key={course.name}
                course={course}
                category={category}
                index={index}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
