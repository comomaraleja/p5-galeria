import { codeToHtml } from "shiki";

// Se ejecuta en el build: el HTML resaltado queda estático.
async function highlight(code: string) {
  return codeToHtml(code, { lang: "javascript", theme: "github-dark-default" });
}

export default async function CodeBlock({ code, filename }: { code: string; filename: string }) {
  const html = await highlight(code.trim());

  return (
    <figure className="border border-line bg-card">
      <figcaption className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-base">
        <span>{filename}</span>
        <span className="text-muted">{code.trim().split("\n").length} líneas</span>
      </figcaption>
      <div className="code font-code text-[13px] leading-6" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
