import fs from "fs";
import path from "path";
import React from "react";
import ReactMarkdown from "react-markdown";

export default function ReadmePage() {

  const readmePath = path.join(process.cwd(), "public", "README.md");
  let content = "";
  try {
    content = fs.readFileSync(readmePath, "utf8");
  } catch (e) {
    content = "# README non trouvé\nLe fichier README.md est introuvable dans le dossier /public.";
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "48px auto",
        padding: "40px 32px",
        color: "var(--foreground)",
        borderRadius: "18px",
        boxShadow: "0 6px 32px rgba(0,0,0,0.10)",
        fontFamily: "Segoe UI, Arial, Helvetica, sans-serif",
        fontSize: "1.08rem",
        lineHeight: 1.7,
      }}
    >
      <style>
        {`
          .readme-content img {
            max-width: 100%;
            height: auto;
            display: block;
            margin: 0 auto;
            max-height: 350px;
          }
        
          .readme-content h1, .readme-content h2, .readme-content h3 {
            color: #16a34a;
            font-weight: 700;
            margin-top: 2.2em;
            margin-bottom: 0.7em;
            line-height: 1.2;
          }
          .readme-content h1 { font-size: 2.5rem; }
          .readme-content h2 { font-size: 2rem; }
          .readme-content h3 { font-size: 1.4rem; }
          .readme-content p {
            margin-bottom: 1.1em;
          }
          .readme-content ul, .readme-content ol {
            margin-left: 1.5em;
            margin-bottom: 1.1em;
          }
            
          .readme-content code {
            background: rgb(36, 37, 50);
            color: #ededed;
            border-radius: 5px;
            padding: 2px 6px;
            font-size: 0.98em;
            font-family: 'Fira Mono', 'Consolas', monospace;
          }
          .readme-content pre code {
            background: none !important;
            padding: 0;
            border-radius: 0;
            font-size: 0.98em;
            font-family: 'Fira Mono', 'Consolas', monospace;
          }
          .readme-content pre {
            background: #0f172a;
            color: #ededed;
            border-radius: 8px;
            padding: 18px 16px;
            overflow-x: auto;
            margin-bottom: 1.5em;
            font-size: 0.98em;
          }
          .readme-content a {
            color: #16a34a;
            text-decoration: underline;
            transition: color 0.2s;
          }
          .readme-content a:hover {
            color: #15803d;
          }
          .readme-content blockquote {
            border-left: 4px solid #16a34a;
            color: #14532d;
            padding: 12px 18px;
            margin: 1.5em 0;
            borderRadius: 8px;
            fontStyle: italic;
          }
          .readme-content table {
            border-collapse: collapse;
            width: 100%;
            margin-bottom: 1.5em;
          }
          .readme-content th, .readme-content td {
            padding: 8px 12px;
            text-align: left;
          }
          .readme-content th {
            font-weight: 600;
          }
        `}
      </style>
      <div className="readme-content">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}