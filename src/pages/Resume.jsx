export default function Resume() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h2 className="text-3xl font-bold mb-4">Resume</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Download a copy of my latest resume below.
      </p>

      {/* FIX: stack on mobile, row on bigger screens */}
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href="/resume.pdf"
          download
          className="rounded-xl px-4 py-2 bg-gray-900 text-white hover:opacity-90 text-center"
        >
          Download PDF
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl px-4 py-2 border border-gray-300 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 text-center"
        >
          View in Browser
        </a>
      </div>
    </div>
  );
}
