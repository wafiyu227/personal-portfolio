import "./globals.css";

export const metadata = {
  title: "Ibrahim Wafiyudeen — Full Stack Developer",
  description:
    "Ibrahim Wafiyudeen is a full stack developer building thoughtful, useful web products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
