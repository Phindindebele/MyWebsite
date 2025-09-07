export const metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen p-8 space-y-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">About Me</h1>
      <p className="text-gray-700 leading-relaxed">
        This is a short bio about me. You can customize this section to share your story,
        experience, and what you&apos;re passionate about.
      </p>
    </main>
  );
}
