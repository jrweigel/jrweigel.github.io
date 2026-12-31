#!/usr/bin/env python3
"""Generate the field guide web edition and PDFs from the chapter Markdown.
Run from repository root: python3 -m pip install reportlab pypdf; python3 scripts/build-ai-os.py
Generated artifacts are committed so Docusaurus serves them without a Python build dependency.
"""
from pathlib import Path
from html import escape
import re
import shutil
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "static/ai-operating-system"
W, H = 720, 900
INK, PAPER, WHITE = "#242039", "#F5F0E5", "#FFFDF6"
PURPLE, TEAL, PINK, YELLOW, LAV = "#6747B7", "#6ED5BC", "#F1A8CB", "#F5D35B", "#DED1F5"
ACCENTS = [TEAL, YELLOW, PINK, LAV, "#B9E1F5"]
URL = "https://jrweigel.github.io/ai-operating-system/"
chapters = sorted((BASE / "chapters").glob("[0-9][0-9]-*.md"))

def parse(path):
    raw = path.read_text(encoding="utf-8")
    title = raw.splitlines()[0][2:]
    sections = []
    for part in re.split(r"(?m)^## ", raw)[1:]:
        heading, body = part.split("\n", 1)
        mode, headline = heading.split(" | ", 1)
        blocks = [x.strip() for x in re.split(r"\n\s*\n", body.strip()) if x.strip()]
        sections.append((mode, headline, blocks))
    return title, sections

def inline(s):
    return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", escape(s))

def rect(c, x, y, w, h, fill, stroke=None, sw=1.3):
    c.setFillColor(HexColor(fill))
    c.setStrokeColor(HexColor(stroke or fill))
    c.setLineWidth(sw)
    c.rect(x, H-y-h, w, h, stroke=bool(stroke), fill=1)

def text(c, x, y, s, size=12, font="Helvetica", color=INK):
    c.setFont(font, size)
    c.setFillColor(HexColor(color))
    c.drawString(x, H-y-size, s)

def para(c, x, y, w, s, size=15, leading=None, color=INK, font="Helvetica"):
    st=ParagraphStyle("p", fontName=font, fontSize=size, leading=leading or size*1.32, textColor=HexColor(color), spaceAfter=0)
    p=Paragraph(inline(s), st)
    _, h=p.wrap(w, H)
    p.drawOn(c,x,H-y-h)
    return y+h

def label(c,x,y,s, color=INK):
    text(c,x,y,s.upper(),11,"Courier-Bold",color)

def line(c,x1,y1,x2,y2,col=INK,sw=1):
    c.setStrokeColor(HexColor(col)); c.setLineWidth(sw); c.line(x1,H-y1,x2,H-y2)

def setup(c, chapter, mode, n, global_n):
    rect(c,0,0,W,H,PAPER)
    for i in range(0, W, 18):
        line(c,i,0,i,H,"#E9E2D7",0.45)
    for i in range(0,H,18):
        line(c,0,i,W,i,"#E9E2D7",0.45)
    rect(c,31,31,658,830,INK)
    rect(c,25,25,658,830,WHITE,INK,1.7)
    rect(c,25,25,658,35,PURPLE,INK,1.7)
    text(c,40,36,"CREATING YOUR AI OPERATING SYSTEM",13,"Courier-Bold","#FFFFFF")
    # A tiny original geometric motif, not a replica of a particular desktop.
    for i,col in enumerate([TEAL,PINK,YELLOW]):
        rect(c,625+15*i,36,10,10,col,INK,.8)
    rect(c,42,76,120,23,ACCENTS[(n-1)%len(ACCENTS)],INK)
    label(c,49,82,f"{chapter:02d} / {mode}")
    line(c,42,817,666,817,INK,.8)
    label(c,42,829,"COFFEE & CHAOS  /  VERSION 1.4")
    text(c,570,826,f"PAGE {global_n:02d}",12,"Courier-Bold")
    text(c,42,842,"Copy prompts and optional exercises: jrweigel.github.io/ai-operating-system",9,"Courier",PURPLE)
    c.linkURL(URL + ("#chapter-01-resources" if chapter == 1 else ""),(42,H-853,500,H-839),relative=0,thickness=0)

def split_blocks(blocks):
    intro=[]; groups=[]; current=("",[])
    for b in blocks:
        if b.startswith("### "):
            if current[1]: groups.append(current)
            current=(b[4:],[])
        elif b.startswith("- "):
            current[1].extend(x[2:] for x in b.splitlines() if x.startswith("- "))
        elif not current[0] and not current[1]:
            intro.append(b)
        else:
            current[1].append(b)
    if current[1]: groups.append(current)
    return intro, groups

def heading(c,title,y=110, size=40):
    return para(c,42,y,624,title,size,size*1.03,font="Helvetica-Bold")+15

def bullet_label(s):
    m=re.match(r"\*\*(.*?)\*\*:?[ ]*(.*)",s)
    if not m: return "",s
    return m.group(1).rstrip(".:"),m.group(2)

def page1(c,headline,blocks):
    y=heading(c,headline,110,38)
    intro, groups=split_blocks(blocks)
    for b in intro: y=para(c,42,y,624,b,16,20)+8
    y+=6
    label(c,42,y,groups[0][0]); y+=24
    # Comparison is the main visual, with actual relationship diagrams.
    bw=300; bh=196
    for i,s in enumerate(groups[0][1]):
        x=42+i*324; name,body=bullet_label(s)
        rect(c,x+4,y+4,bw,bh,INK)
        rect(c,x,y,bw,bh,["#F2E7D6","#E6F6EE"][i],INK)
        rect(c,x,y,bw,28,[PINK,TEAL][i],INK)
        label(c,x+12,y+9,name)
        for j in range(3):
            sx=x+15+j*94
            rect(c,sx,y+42,82,25,WHITE,INK)
            text(c,sx+12,y+49,f"Tool {j+1}",11,"Courier-Bold")
            if i==0:
                line(c,sx+41,y+67,sx+41,y+84)
                rect(c,sx,y+84,82,27,WHITE,INK)
                text(c,sx+7,y+93,"Context",11,"Helvetica-Bold")
            else:
                line(c,sx+41,y+67,sx+41,y+81)
                line(c,sx+41,y+81,x+150,y+81)
        if i==1:
            line(c,x+150,y+81,x+150,y+89)
            rect(c,x+15,y+89,270,22,WHITE,INK)
            text(c,x+64,y+94,"Shared AI OS foundations",11,"Helvetica-Bold")
        end=para(c,x+12,y+121,bw-24,body,13,16)
        assert end<y+bh-6, (name,end,y+bh)
    y+=bh+23
    label(c,42,y,groups[1][0]); y+=23
    for i,s in enumerate(groups[1][1]):
        rect(c,42,y+4,6,23,[TEAL,PINK,YELLOW,LAV][i])
        y=para(c,58,y,608,s,15,19)+9
    return y

def page2(c,headline,blocks):
    y=heading(c,headline,110,38)
    intro,groups=split_blocks(blocks)
    for b in intro: y=para(c,42,y,624,b,15,19)+10
    for i,item in enumerate(groups[0][1]):
        name,body=bullet_label(item)
        h=68
        rect(c,42,y,624,h,"#F8F5EC",INK,1)
        rect(c,42,y,145,h,ACCENTS[i],INK,1)
        text(c,54,y+7,f"0{i+1}",12,"Courier-Bold")
        end_title=para(c,54,y+24,120,name,15,17,font="Helvetica-Bold")
        end=para(c,202,y+8,450,body,14.5,17.5)
        assert end<y+h-4 and end_title<y+h-4,(name,end,y+h)
        y+=h+7
    y+=6
    label(c,42,y,groups[1][0]); y+=19
    y=para(c,42,y,624,groups[1][1][0],14,17.5)+12
    # A practical reusable prompt follows the routing explanation.
    body=groups[2][1][0]
    h=106
    rect(c,42,y,624,h,LAV,INK)
    rect(c,42,y,624,25,PURPLE,INK)
    label(c,54,y+8,groups[2][0],"#FFFFFF")
    end=para(c,54,y+34,600,body,14,17.5)
    assert end<y+h-7, (end,y+h)
    return y+h

def page3(c,headline,blocks):
    y=heading(c,headline,110,38)
    intro,groups=split_blocks(blocks)
    for b in intro: y=para(c,42,y,624,b,15,19)+12
    label(c,42,y,groups[0][0]); y+=20
    y=para(c,42,y,624,groups[0][1][0],14,17.5)+13
    # The exact interview prompt is readable and copyable; download from site.
    h=278
    rect(c,42,y,624,h,"#F6F0E6",INK)
    rect(c,42,y,624,28,PURPLE,INK)
    label(c,54,y+9,groups[1][0],"#FFFFFF")
    py=y+39
    for p in groups[1][1]:
        py=para(c,54,py,600,p,15,20)+10
    assert py<y+h-6,(py,y+h)
    y+=h+14
    label(c,42,y,groups[2][0]); y+=20
    for i,entry in enumerate(groups[2][1]):
        if entry.startswith("Next:"):
            y=para(c,42,y,624,entry,13,17,font="Helvetica-Bold")+4
        else:
            rect(c,42,y+3,6,20,ACCENTS[i%len(ACCENTS)])
            y=para(c,57,y,609,entry,14,17.5)+8
    return y

def generic_page(c,headline,blocks):
    # Later chapters can use arbitrary subsections and lists. Fail loudly on
    # overflow so the author can split a long topic into another ## section.
    y=heading(c,headline,110,38)
    for b in blocks:
        if b.startswith("### "):
            y+=6
            label(c,42,y,b[4:]); y+=23
        elif b.startswith("- "):
            for i,item in enumerate(b.splitlines()):
                if not item.startswith("- "): continue
                rect(c,42,y+4,6,22,ACCENTS[i%len(ACCENTS)])
                y=para(c,58,y,608,item[2:],15,19)+12
        else:
            y=para(c,42,y,624,b,16,21)+12
        if y>=810: return y
    return y

def html_blocks(blocks):
    out=[]
    prompt=False
    for b in blocks:
        if b.startswith("### "):
            if prompt: out.append("</div>"); prompt=False
            name=b[4:]
            if name in ("Session closeout prompt","Working manual interview prompt"):
                out.append('<div class="prompt-box"><h3>'+escape(name)+"</h3>"); prompt=True
            else: out.append("<h3>"+escape(name)+"</h3>")
        elif b.startswith("- "):
            out.append("<ol>"+"".join("<li>"+inline(x[2:])+"</li>" for x in b.splitlines() if x.startswith("- "))+"</ol>")
        else: out.append("<p>"+inline(b)+"</p>")
    if prompt: out.append("</div>")
    return "".join(out)

def main():
    downloads=BASE/"downloads"; downloads.mkdir(exist_ok=True)
    writer=PdfWriter()
    writer.add_metadata({"/Title":"Creating Your AI Operating System — Field Guide","/Author":"Jen | Coffee & Chaos"})
    html_chapters=[]
    cards=[]
    page_n=0
    for path in chapters:
        i=int(path.name[:2])
        title,sections=parse(path)
        pdf=downloads/f"chapter-{i:02d}.pdf"
        c=canvas.Canvas(str(pdf),pagesize=(W,H),pageCompression=1,invariant=1)
        c.setTitle("Creating Your AI Operating System — "+title)
        c.setAuthor("Jen | Coffee & Chaos")
        for j,(mode,headline,blocks) in enumerate(sections,1):
            page_n+=1
            setup(c,i,mode,j,page_n)
            renderer=[page1,page2,page3][j-1] if i==1 and j<=3 else generic_page
            bottom=renderer(c,headline,blocks)
            assert bottom<810,f"Page {page_n} overflows: {bottom}"
            c.showPage()
        c.save()
        writer.append(str(pdf))
        card_title=re.sub(r"^Chapter\s+\d+:\s*", "", title, flags=re.IGNORECASE)
        cards.append(f'<a class="chapter-card" href="#chapter-{i:02d}"><span>CHAPTER {i:02d}</span><strong>{escape(card_title)}</strong><span>Read chapter &#8594;</span></a>')
        html_chapters.append(f'<article id="chapter-{i:02d}" class="chapter"><header class="chapter-header"><h2>{escape(title)}</h2><div class="actions"><a class="button" href="downloads/{pdf.name}" download>Download chapter PDF</a><a class="plain" href="chapters/{path.name}" download>Markdown source</a></div></header>'+''.join(f'<section class="window{" window--build" if mode.strip().lower()=="build" else ""}"><div class="bar"><span>{escape(mode)}</span><span aria-hidden="true">▪ ▪ ▪</span></div><div class="window-body"><h3 class="headline">{escape(headline)}</h3>{html_blocks(blocks)}</div></section>' for mode,headline,blocks in sections)+'</article>')
    # The actual prompt text comes from the chapter, so downloads cannot drift.
    _, first_sections=parse(chapters[0])
    for section_idx, group_title, filename in [
        (1,"Session closeout prompt","session-closeout.md"),
        (2,"Working manual interview prompt","working-manual-interview.md")
    ]:
        _, groups=split_blocks(first_sections[section_idx][2])
        body=next(parts for title,parts in groups if title==group_title)
        (BASE/"templates"/filename).write_text("# "+group_title+"\n\n"+"\n\n".join(body)+"\n",encoding="utf-8")
    with open(downloads/"ai-os-field-guide.pdf","wb") as f: writer.write(f)
    html='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="A practical, tool-agnostic field guide to building AI capabilities that evolve with you."><title>Creating Your AI Operating System | Coffee &amp; Chaos</title><link rel="stylesheet" href="styles.css"></head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-nav"><a class="brand" href="/">Fueled by Chaos &amp; Coffee</a><nav aria-label="Main navigation"><a href="/blog">Blog</a><a href="/resources">Projects &amp; Resources</a><a href="/about">About</a></nav></header>
<main id="main"><section class="hero window"><div class="bar"><span>COFFEE &amp; CHAOS / FIELD GUIDE</span><span aria-hidden="true">▪ ▪ ▪</span></div><div class="hero-inner"><div><p class="eyebrow">A living field guide · Version 1.4</p><h1>Creating your <em>AI operating system.</em></h1><p class="intro">Build AI capabilities that evolve with you, not a collection of tools that you have to keep rebuilding.</p><div class="actions"><a class="button" href="#chapters">Start reading</a><a class="button secondary" href="downloads/ai-os-field-guide.pdf" download>Download the field guide (PDF)</a></div></div><div class="desktop" aria-hidden="true"><div class="folder mint">CONTEXT</div><div class="folder gold">PROJECTS</div><div class="folder pink">CAPABILITIES</div><div class="folder lilac">STANDARDS</div><div class="folder mint">DELEGATION</div><div class="desktop-line">↻ LEARN / UPDATE / RETAIN</div></div></div></section>
<section id="chapters" class="catalog" aria-labelledby="catalog-title"><div><h2 id="catalog-title">Chapters</h2><p>Each installment contains a mental model, design choices and a concrete exercise. The cumulative PDF grows as chapters are released.</p></div><div class="chapter-grid">'''+''.join(cards)+'''</div></section>
<section id="chapter-01-resources" class="toolkit window"><div class="bar"><span>CHAPTER 01 / RESOURCES</span></div><div class="window-body"><h2>Put Chapter 1 into practice</h2><p>Download the two prompts from Chapter 1 as Markdown files so you can copy them into your approved AI tool.</p><div class="downloads"><a href="templates/working-manual-interview.md" download><strong>Working manual interview prompt</strong><span>Markdown ↓</span></a><a href="templates/session-closeout.md" download><strong>Session closeout prompt</strong><span>Markdown ↓</span></a></div><h3>Optional exercises</h3><p>Assess your starting point or follow a step-by-step before-and-after test to see whether your working manual improves AI output.</p><div class="downloads"><a href="templates/starting-point-assessment.md" download><strong>Starting-point assessment</strong><span>Markdown ↓</span></a><a href="templates/first-context-experiment.md" download><strong>Does your working manual make a difference?</strong><span>Markdown ↓</span></a></div></div></section>'''+''.join(html_chapters)+'''<aside class="evidence"><strong>About this guide.</strong> It is informed by firsthand work building, testing and maintaining AI systems. The Chapter 1 exercise has not been broadly validated. Use your own results to guide decisions. <a href="CHANGELOG.md">Release notes</a></aside></main><footer><a href="/">Coffee &amp; Chaos</a><span>Written by Jen · Built to evolve</span></footer></body></html>'''
    (BASE/"index.html").write_text(html,encoding="utf-8")
    print(f"Generated {len(chapters)} chapter(s), {page_n} pages, web edition and cumulative PDF.")

if __name__ == "__main__": main()
