import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/reenie-beanie";
import "./globals.css";
import "./personal.css";
import "./skills.css";
import "./theme.css";
export const metadata = {
  title: "Nicolò Poletto | Digital Communication & Web Design",
  description: "Explore the portfolio of Nicolò Poletto, a digital communication specialist and web designer based in Monza, Italy. Discover projects in web design, digital marketing, graphic design and SEO.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: `try {
          if (localStorage.getItem("np-theme") === "dark") document.documentElement.dataset.theme = "dark";
        } catch {}`}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
