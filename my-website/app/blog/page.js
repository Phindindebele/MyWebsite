export const metadata = {
  title: 'Blog',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen p-8 space-y-6">
      <h1 className="text-3xl font-bold">Blog</h1>
      <p className="text-gray-600">Substack embed:</p>
      {/* Replace the src below with your Substack publication URL */}
      <iframe
        src="https://substack.com/embed"
        width="100%"
        height="600"
        frameBorder="0"
        scrolling="yes"
        className="border rounded"
        title="Substack"
      />
    </main>
  );
}
