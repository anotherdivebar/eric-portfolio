"""Regenerate the downloadable PDF from the same typed records as the HTML resume.

Run with Python, ReportLab, and Node 22.13 or newer from any directory.
"""

import json
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit
from xml.sax.saxutils import escape, quoteattr

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    HRFlowable, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer,
)

ROOT = Path(__file__).resolve().parents[1]
EXPORT = """
import { career, resumeSummary, resumeUrl, edenExperience } from './src/data/career.ts';
import { contact, positioning, socialProfiles } from './src/data/profile.ts';
import { skillGroups } from './src/data/skills.ts';
console.log(JSON.stringify({ career, resumeSummary, resumeUrl, edenExperience,
  contact, socialProfiles, title: positioning.title, skills: skillGroups }));
"""
data = json.loads(subprocess.check_output(
    ["node", "--disable-warning=ExperimentalWarning", "--input-type=module", "-e", EXPORT],
    cwd=ROOT, text=True, encoding="utf-8",
))
contact = data["contact"]
output = ROOT / "public" / unquote(data["resumeUrl"].lstrip("/"))
ink = colors.HexColor("#13242D")
accent = colors.HexColor("#12685F")
muted = colors.HexColor("#465C62")
rule = colors.HexColor("#B9C9C6")


def style(name, font, size, leading, color=ink, **kwargs):
    return ParagraphStyle(name, fontName=font, fontSize=size, leading=leading,
                          textColor=color, **kwargs)


name_style = style("Name", "Times-Roman", 35, 39)
title_style = style("Title", "Helvetica-Bold", 14, 18, accent, spaceAfter=8)
contact_style = style("Contact", "Helvetica", 10, 15)
section_style = style("Section", "Times-Roman", 21, 24, spaceBefore=10, spaceAfter=5)
company_style = style("Company", "Helvetica-Bold", 13, 17, spaceBefore=8)
role_style = style("Role", "Helvetica-Bold", 10.3, 14, accent)
date_style = style("Dates", "Helvetica", 9.5, 13, muted, spaceAfter=5)
body_style = style("Text", "Helvetica", 10.4, 14.8, spaceAfter=4)
bullet_style = style("Experience", "Helvetica", 10.4, 14.8, leftIndent=11,
                     bulletIndent=0, bulletFontSize=8, spaceAfter=4)


def plain(value):
    return escape(value.replace("–", "-"))


def link(label, url):
    return f'<link href={quoteattr(url)} color="#12685F"><u>{plain(label)}</u></link>'


def footer(canvas, document):
    canvas.saveState()
    canvas.setStrokeColor(rule)
    canvas.line(48, 39, 564, 39)
    canvas.setFont("Helvetica", 8.5)
    canvas.setFillColor(muted)
    canvas.drawString(48, 26, f"{contact['name']}  /  Resume")
    canvas.drawRightString(564, 26, str(document.page))
    canvas.restoreState()


doc = SimpleDocTemplate(str(output), pagesize=letter, leftMargin=43, rightMargin=43,
                        topMargin=35, bottomMargin=49, title=f"{contact['name']} | Resume",
                        author=contact["name"], subject=data["title"])
story = [
    Paragraph(plain(contact["name"]), name_style),
    Paragraph(plain(data["title"]), title_style),
    Paragraph(" &nbsp; | &nbsp; ".join([
        plain(contact["location"]), link(contact["email"], "mailto:" + contact["email"]),
        link(contact["phone"], contact["phoneHref"]),
        *(link(profile["label"], profile["url"]) for profile in data["socialProfiles"]),
    ]), contact_style),
    Paragraph(" &nbsp; | &nbsp; ".join([
        link(urlsplit(contact["portfolioUrl"]).netloc, contact["portfolioUrl"]),
        link(urlsplit(contact["companyUrl"]).netloc, contact["companyUrl"]),
    ]), contact_style),
    Spacer(1, 9),
    HRFlowable(width="100%", thickness=.8, color=rule),
    Paragraph("Professional summary", section_style),
    Paragraph(plain(data["resumeSummary"]), body_style),
    Paragraph("Professional experience", section_style),
]

for job in data["career"]:
    if job["id"] == "vale-field-services":
        story.extend([PageBreak(), Paragraph("Professional experience, continued", section_style)])
    heading = [
        Paragraph(plain(job["company"]), company_style),
        Paragraph(plain(job["role"]), role_style),
        Paragraph(plain(job["dates"] + "  |  " + job["location"]), date_style),
    ]
    bullets = [Paragraph(plain(item), bullet_style, bulletText="•") for item in job["bullets"]]
    story.extend([KeepTogether([*heading, bullets[0]]), *bullets[1:]])

story.append(Paragraph("Skills in practice", section_style))
for group in data["skills"]:
    story.append(Paragraph(f"<b>{plain(group['title'])}.</b> {plain(group['resume'])}", body_style))
story.extend([
    Paragraph(plain(data["edenExperience"]["company"] + " | " + data["edenExperience"]["role"]), section_style),
    Paragraph(plain(data["edenExperience"]["dates"]), date_style),
    Paragraph(plain(data["edenExperience"]["summary"]), body_style),
])
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(output)
