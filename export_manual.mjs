import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const mdPath = path.join(root, 'MANUAL_TECNICO_GEOVIBES.md');
const htmlPath = path.join(root, 'MANUAL_TECNICO_GEOVIBES.html');
const pdfPath = path.join(root, 'MANUAL_TECNICO_GEOVIBES.pdf');

const md = fs.readFileSync(mdPath, 'utf8');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function inlineFormat(text) {
  const codeSpans = [];
  let out = escapeHtml(text).replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSpans.push(`<code>${code}</code>`) - 1;
    return `\u0000CODE${idx}\u0000`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[([^\]]+)\]\((#[^)]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)]);
  return out;
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));
}

function markdownToHtml(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Raw HTML blocks (like cover div)
    if (line.trim() === '<div align="center">') {
      const block = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '</div>') {
        block.push(lines[i]);
        i++;
      }
      i++;
      html.push(`<section class="cover">${markdownToHtml(block.join('\n'))}</section>`);
      continue;
    }

    // Fenced code blocks
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const code = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i++;
      }
      i++;
      html.push(`<pre><code class="lang-${escapeHtml(lang)}">${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      if (!(html.length > 0 && html[html.length - 1].startsWith('<section class="cover">'))) {
        html.push('<hr />');
      }
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const id = slugify(rawText);
      const isChapter1 = rawText.startsWith('1. ');
      const cls = isChapter1 ? ' class="page-break-before"' : '';
      html.push(`<h${level} id="${id}"${cls}>${inlineFormat(rawText)}</h${level}>`);
      i++;
      continue;
    }

    // Markdown table
    if (
      line.trim().startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|?$/.test(lines[i + 1].trim())
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${inlineFormat(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${inlineFormat(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      html.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('> ')) {
      const q = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        q.push(lines[i].trim().slice(2));
        i++;
      }
      html.push(`<blockquote>${inlineFormat(q.join(' '))}</blockquote>`);
      continue;
    }

    // Unordered list
    if (/^\s*-\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        items.push(`<li>${inlineFormat(lines[i].replace(/^\s*-\s+/, ''))}</li>`);
        i++;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${inlineFormat(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
        i++;
      }
      html.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph (preserve explicit markdown two-space line breaks)
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('> ') &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^\s*-\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      lines[i].trim() !== '</div>'
    ) {
      para.push(lines[i]);
      i++;
    }
    const joined = para
      .map((p) => (p.endsWith('  ') ? `${inlineFormat(p.trimEnd())}<br />` : inlineFormat(p)))
      .join(' ');
    html.push(`<p>${joined}</p>`);
  }

  return html.join('\n');
}

const bodyHtml = markdownToHtml(md);

const fullHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Manual Técnico de Infraestructura e Implementación - GeoVibes</title>
  <style>
    @page {
      size: letter;
      margin: 20mm 18mm 20mm 18mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #1f2937;
      line-height: 1.5;
      font-size: 10.5pt;
      margin: 0;
      padding: 24px;
      max-width: 900px;
      margin-inline: auto;
    }
    .cover {
      text-align: center;
      padding: 36px 20px 24px;
      page-break-after: always;
    }
    .cover h1 {
      font-size: 17pt;
      color: #0f1c36;
      border: none;
      margin-bottom: 6px;
    }
    .cover h3 {
      font-size: 11.5pt;
      color: #1e40af;
      margin-top: 0;
      margin-bottom: 24px;
    }
    .cover p {
      margin: 12px 0;
      font-size: 11pt;
    }
    .page-break-before {
      page-break-before: always;
    }
    h2 {
      color: #0f1c36;
      font-size: 14pt;
      border-bottom: 2px solid #1e40af;
      padding-bottom: 4px;
      margin-top: 24px;
      page-break-after: avoid;
    }
    h3 {
      color: #1e40af;
      font-size: 11.5pt;
      margin-top: 16px;
      page-break-after: avoid;
    }
    p { margin: 8px 0; text-align: justify; }
    ul, ol { margin: 6px 0 10px 20px; }
    li { margin: 3px 0; }
    a { color: #1e40af; text-decoration: none; }
    code {
      font-family: "Consolas", "Cascadia Code", monospace;
      background: #f1f5f9;
      padding: 1px 4px;
      border-radius: 3px;
      font-size: 9.2pt;
    }
    pre {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #1e40af;
      padding: 10px 12px;
      border-radius: 4px;
      overflow-x: auto;
      white-space: pre-wrap;
      word-break: break-word;
      page-break-inside: avoid;
    }
    pre code {
      background: transparent;
      padding: 0;
      font-size: 8.8pt;
      line-height: 1.4;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 16px;
      font-size: 9.2pt;
      page-break-inside: auto;
    }
    tr { page-break-inside: avoid; }
    th {
      background: #0f1c36;
      color: #ffffff;
      text-align: left;
      padding: 8px 10px;
      border: 1px solid #0f1c36;
      font-weight: 600;
    }
    th code {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
    }
    td {
      padding: 7px 10px;
      border: 1px solid #cbd5e1;
      vertical-align: top;
    }
    tbody tr:nth-child(even) td {
      background: #f8fafc;
    }
    blockquote {
      margin: 10px 0;
      padding: 8px 12px;
      background: #eff6ff;
      border-left: 4px solid #1e40af;
      color: #1e3a8a;
    }
    hr {
      border: none;
      border-top: 1px solid #cbd5e1;
      margin: 16px 0;
    }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

fs.writeFileSync(htmlPath, fullHtml, 'utf8');
console.log('HTML generado:', htmlPath);

const edgeCandidates = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const edge = edgeCandidates.find((p) => fs.existsSync(p));
if (edge) {
  execFileSync(edge, [
    '--headless',
    '--disable-gpu',
    '--no-sandbox',
    `--print-to-pdf=${pdfPath}`,
    htmlPath,
  ]);
  console.log('PDF generado:', pdfPath);
} else {
  console.log('Edge no encontrado; abre MANUAL_TECNICO_GEOVIBES.html para imprimir a PDF.');
}
