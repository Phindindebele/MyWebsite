import "../styles/globals.css";

export const metadata = {
  title: {
    default: "My Website",
    template: "%s | My Website",
  },
  description: "Personal website built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
