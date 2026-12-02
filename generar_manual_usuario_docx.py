"""
generar_manual_usuario_docx.py
Genera Manual_de_Usuario_GeoVibes.docx a partir de MANUAL_DE_USUARIO_GEOVIBES.md
con portada institucional ESFE/AGAPE, encabezado y pie de pagina en todas las hojas,
tablas estilizadas, bloques de codigo y espacios reservados para capturas de pantalla.

Requisitos:
    pip install python-docx
Uso:
    python generar_manual_usuario_docx.py
"""

from pathlib import Path
import re
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls


ROOT = Path(__file__).resolve().parent
MD_PATH = ROOT / "MANUAL_DE_USUARIO_GEOVIBES.md"
DOCX_PATH = ROOT / "Manual_de_Usuario_GeoVibes.docx"

HEADER_TEXT = "ESFE/AGAPE - Manual de Usuario y Despliegue (Sistema Web y Móvil)"
FOOTER_TEXT = "Técnico en Ingeniería de Desarrollo de Software | Módulo: Implementación de Sistemas Informáticos"

COLOR_PRIMARY = RGBColor(0x0F, 0x76, 0x6E)  # Verde azulado institucional
COLOR_NAVY = RGBColor(0x0F, 0x1C, 0x36)
COLOR_GRAY = RGBColor(0x55, 0x55, 0x55)
COLOR_TEXT = RGBColor(0x1F, 0x29, 0x37)


def set_cell_shading(cell, fill_hex: str) -> None:
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=100, bottom=100, left=140, right=140) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_table_borders(table, color="CBD5E1") -> None:
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="6" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="6" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="6" w:space="0" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="6" w:space="0" w:color="{color}"/>'
        f'<w:insideH w:val="single" w:sz="4" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="single" w:sz="4" w:space="0" w:color="{color}"/>'
        f"</w:tblBorders>"
    )
    tblPr.append(borders)


def add_inline_runs(paragraph, text: str, base_size=10.5, base_color=COLOR_TEXT) -> None:
    pattern = re.compile(r"(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(#[^)]+\))")
    pos = 0
    for match in pattern.finditer(text):
        if match.start() > pos:
            r = paragraph.add_run(text[pos : match.start()])
            r.font.size = Pt(base_size)
            r.font.color.rgb = base_color
        token = match.group(0)
        if token.startswith("`") and token.endswith("`"):
            r = paragraph.add_run(token[1:-1])
            r.font.name = "Consolas"
            r.font.size = Pt(base_size - 1)
            r.font.color.rgb = COLOR_NAVY
        elif token.startswith("**") and token.endswith("**"):
            r = paragraph.add_run(token[2:-2])
            r.bold = True
            r.font.size = Pt(base_size)
            r.font.color.rgb = base_color
        elif token.startswith("*") and token.endswith("*"):
            r = paragraph.add_run(token[1:-1])
            r.italic = True
            r.font.size = Pt(base_size)
            r.font.color.rgb = base_color
        elif token.startswith("["):
            label = token[1 : token.index("]")]
            r = paragraph.add_run(label)
            r.font.size = Pt(base_size)
            r.font.color.rgb = COLOR_PRIMARY
        pos = match.end()
    if pos < len(text):
        r = paragraph.add_run(text[pos:])
        r.font.size = Pt(base_size)
        r.font.color.rgb = base_color


def add_screenshot_placeholder(doc: Document, caption: str) -> None:
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.2)
    set_cell_shading(cell, "F1F5F9")
    set_cell_margins(cell, top=220, bottom=220, left=180, right=180)
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="dashed" w:sz="8" w:space="0" w:color="0F766E"/>'
        f'<w:bottom w:val="dashed" w:sz="8" w:space="0" w:color="0F766E"/>'
        f'<w:left w:val="dashed" w:sz="8" w:space="0" w:color="0F766E"/>'
        f'<w:right w:val="dashed" w:sz="8" w:space="0" w:color="0F766E"/>'
        f"</w:tcBorders>"
    )
    tcPr.append(borders)
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r1 = p.add_run("ESPACIO RESERVADO PARA EVIDENCIA VISUAL\n")
    r1.bold = True
    r1.font.size = Pt(9.5)
    r1.font.color.rgb = COLOR_PRIMARY
    r2 = p.add_run(caption)
    r2.italic = True
    r2.font.size = Pt(9.5)
    r2.font.color.rgb = COLOR_GRAY
    doc.add_paragraph()


def add_code_block(doc: Document, code_lines: list[str]) -> None:
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.4)
    set_cell_shading(cell, "F8FAFC")
    set_cell_margins(cell, top=110, bottom=110, left=150, right=150)
    set_table_borders(tbl, color="CBD5E1")
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    r = p.add_run("\n".join(code_lines))
    r.font.name = "Consolas"
    r.font.size = Pt(8.8)
    r.font.color.rgb = COLOR_NAVY
    doc.add_paragraph()


def build_cover_page(doc: Document) -> None:
    p_inst = doc.add_paragraph()
    p_inst.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_inst.paragraph_format.space_before = Pt(18)
    p_inst.paragraph_format.space_after = Pt(4)
    r = p_inst.add_run("ESCUELA SUPERIOR FRANCISCANA ESPECIALIZADA / AGAPE\n")
    r.bold = True
    r.font.size = Pt(14)
    r.font.color.rgb = COLOR_NAVY
    r2 = p_inst.add_run("MINISTERIO DE EDUCACIÓN, CIENCIA Y TECNOLOGÍA (MEGATEC)")
    r2.bold = True
    r2.font.size = Pt(10.5)
    r2.font.color.rgb = COLOR_PRIMARY

    doc.add_paragraph()
    fields = [
        ("CARRERA", "TÉCNICO EN INGENIERÍA DE DESARROLLO DE SOFTWARE"),
        ("MÓDULO", "IMPLEMENTACIÓN DE SISTEMAS INFORMÁTICOS"),
        ("TÍTULO", "MANUAL DE USUARIO E IMPLEMENTACIÓN DE APLICACIÓN WEB Y MÓVIL (GEOVIBES)"),
        (
            "INTEGRANTES(S)",
            "[NOMBRE COMPLETO INTEGRANTE 1] — 100%\n"
            "[NOMBRE COMPLETO INTEGRANTE 2] — 100%\n"
            "[NOMBRE COMPLETO INTEGRANTE 3] — 100%\n"
            "[NOMBRE COMPLETO INTEGRANTE 4] — 100%\n"
            "[NOMBRE COMPLETO INTEGRANTE 5] — 100%",
        ),
        ("DOCENTE", "GERBER ALEXIS GÓMEZ HIDALGO"),
        ("FECHA DE PRESENTACIÓN", "30/11/2026"),
        ("CICLO", "C4-26"),
    ]
    for label, value in fields:
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(8)
        rl = p.add_run(f"{label}\n")
        rl.bold = True
        rl.font.size = Pt(11)
        rl.font.color.rgb = COLOR_NAVY
        rv = p.add_run(value)
        rv.font.size = Pt(11)
        rv.font.color.rgb = COLOR_GRAY

    doc.add_page_break()


def configure_document(doc: Document) -> None:
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = COLOR_TEXT

    for section in doc.sections:
        section.top_margin = Inches(0.85)
        section.bottom_margin = Inches(0.85)
        section.left_margin = Inches(0.95)
        section.right_margin = Inches(0.95)

        hp = section.header.paragraphs[0]
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        hr = hp.add_run(HEADER_TEXT)
        hr.font.size = Pt(8.5)
        hr.font.color.rgb = COLOR_GRAY

        fp = section.footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        fr = fp.add_run(FOOTER_TEXT)
        fr.font.size = Pt(8.5)
        fr.font.color.rgb = COLOR_GRAY


def split_table_row(line: str) -> list[str]:
    return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def generate_docx() -> None:
    md_text = MD_PATH.read_text(encoding="utf-8")
    lines = md_text.splitlines()

    doc = Document()
    configure_document(doc)
    build_cover_page(doc)

    # Saltar bloque de portada en el markdown hasta "## Contenido"
    idx = 0
    while idx < len(lines) and not lines[idx].startswith("## Contenido"):
        idx += 1

    while idx < len(lines):
        line = lines[idx]
        stripped = line.strip()

        if stripped.startswith("```"):
            idx += 1
            code_lines = []
            while idx < len(lines) and not lines[idx].strip().startswith("```"):
                code_lines.append(lines[idx])
                idx += 1
            idx += 1
            add_code_block(doc, code_lines)
            continue

        if stripped.startswith("[INSERTAR CAPTURA:"):
            add_screenshot_placeholder(doc, stripped)
            idx += 1
            continue

        img_match = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", stripped)
        if img_match:
            alt_text, rel_path = img_match.group(1), img_match.group(2)
            img_file = ROOT / rel_path
            if img_file.exists():
                p_img = doc.add_paragraph()
                p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p_img.paragraph_format.space_before = Pt(6)
                p_img.paragraph_format.space_after = Pt(4)
                width_in = Inches(3.1) if "movil" in rel_path else Inches(6.0)
                p_img.add_run().add_picture(str(img_file), width=width_in)
            else:
                add_screenshot_placeholder(doc, f"[INSERTAR CAPTURA: {alt_text}]")
            idx += 1
            continue

        if stripped == "---":
            idx += 1
            continue

        if stripped.startswith("## "):
            title = stripped[3:].strip()
            if title.startswith("1. "):
                doc.add_page_break()
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(14)
            p.paragraph_format.space_after = Pt(6)
            p.paragraph_format.keep_with_next = True
            r = p.add_run(title)
            r.bold = True
            r.font.size = Pt(14.5)
            r.font.color.rgb = COLOR_PRIMARY
            idx += 1
            continue

        if stripped.startswith("### "):
            subtitle = stripped[4:].strip()
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(10)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.keep_with_next = True
            r = p.add_run(subtitle)
            r.bold = True
            r.font.size = Pt(12)
            r.font.color.rgb = COLOR_NAVY
            idx += 1
            continue

        if stripped.startswith("|") and idx + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|?$", lines[idx + 1].strip()):
            headers = split_table_row(lines[idx])
            idx += 2
            rows = []
            while idx < len(lines) and lines[idx].strip().startswith("|"):
                rows.append(split_table_row(lines[idx]))
                idx += 1
            tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
            tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
            set_table_borders(tbl)
            for c_idx, h_text in enumerate(headers):
                cell = tbl.cell(0, c_idx)
                set_cell_shading(cell, "E6EEF5")
                set_cell_margins(cell)
                cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                p = cell.paragraphs[0]
                r = p.add_run(h_text)
                r.bold = True
                r.font.size = Pt(9.5)
                r.font.color.rgb = COLOR_NAVY
            for r_idx, row in enumerate(rows, start=1):
                for c_idx, val in enumerate(row):
                    if c_idx >= len(headers):
                        continue
                    cell = tbl.cell(r_idx, c_idx)
                    set_cell_margins(cell)
                    if r_idx % 2 == 0:
                        set_cell_shading(cell, "F8FAFC")
                    p = cell.paragraphs[0]
                    add_inline_runs(p, val, base_size=9.2)
            doc.add_paragraph()
            continue

        if re.match(r"^\s*-\s+", line):
            item_text = re.sub(r"^\s*-\s+", "", line)
            p = doc.add_paragraph(style="List Bullet")
            p.paragraph_format.space_after = Pt(3)
            add_inline_runs(p, item_text)
            idx += 1
            continue

        if re.match(r"^\s*\d+\.\s+", line):
            item_text = re.sub(r"^\s*\d+\.\s+", "", line)
            p = doc.add_paragraph(style="List Number")
            p.paragraph_format.space_after = Pt(3)
            add_inline_runs(p, item_text)
            idx += 1
            continue

        if stripped == "":
            idx += 1
            continue

        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.space_after = Pt(5)
        add_inline_runs(p, stripped)
        idx += 1

    doc.save(DOCX_PATH)
    print(f"Documento generado correctamente: {DOCX_PATH}")


if __name__ == "__main__":
    generate_docx()
