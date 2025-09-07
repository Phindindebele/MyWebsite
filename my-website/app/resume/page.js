export const metadata = {
  title: 'Resume',
};

export default function ResumePage() {
  return (
    <main className="min-h-screen p-8 space-y-6">
      <h1 className="text-3xl font-bold">Resume</h1>
      <p className="text-gray-600">Download a PDF copy of my resume below.</p>
      <a
        href="/resume.pdf"
        download
        className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Download Resume (PDF)
      </a>
      <object data="/resume.pdf" type="application/pdf" width="100%" height="600" className="border rounded">
        <p>
          Your browser doesn&apos;t support embedded PDFs. Please use the download link above.
        </p>
      </object>
    </main>
  );
}
