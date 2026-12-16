import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/reenie-beanie";
import "./globals.css";
import "./personal.css";
import "./skills.css";
import "./theme.css";
export const metadata = {
  title: "Nicolò Poletto — Portfolio",
  description: "Omnichannel Communication Specialist & Web Designer based in Monza, Italy.",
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
