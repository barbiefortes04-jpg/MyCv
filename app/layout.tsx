import "./globals.css";

export const metadata = {
  title: "My Cute CV",
  description: "A simple and aesthetic CV layout with pastel pink theme",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="cv-wrapper">
          {children}
        </main>
      </body>
    </html>
  );
}
