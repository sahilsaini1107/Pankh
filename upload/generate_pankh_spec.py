#!/usr/bin/env python3
"""
Pankh Website & Brand Specification — Refactored PDF
Generated via ReportLab Report pipeline
"""

import os, sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm, cm, inch
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, KeepTogether, ListFlowable, ListItem, HRFlowable
)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.lib.colors import HexColor

# ── Palette (cascade output) ────────────────────────────────────────
PAGE_BG       = HexColor('#f5f5f4')
SECTION_BG    = HexColor('#f1f0ef')
CARD_BG       = HexColor('#e8e7e4')
TABLE_STRIPE  = HexColor('#f4f3f2')
HEADER_FILL   = HexColor('#786c49')
COVER_BLOCK   = HexColor('#7f7558')
BORDER        = HexColor('#c8c4b5')
ICON          = HexColor('#9a8440')
ACCENT        = HexColor('#5035a2')
ACCENT_2      = HexColor('#59c790')
TEXT_PRIMARY   = HexColor('#191816')
TEXT_MUTED     = HexColor('#8e8c85')
SEM_SUCCESS   = HexColor('#397e50')
SEM_WARNING   = HexColor('#a78a4f')
SEM_ERROR     = HexColor('#8d4d47')
SEM_INFO      = HexColor('#486b8e')

# ── Dimensions ──────────────────────────────────────────────────────
PAGE_W, PAGE_H = A4
LEFT_M = 22*mm
RIGHT_M = 22*mm
TOP_M = 25*mm
BOT_M = 25*mm
CONTENT_W = PAGE_W - LEFT_M - RIGHT_M

OUTPUT_DIR = '/home/z/my-project/download'
BODY_PDF   = os.path.join(OUTPUT_DIR, 'pankh_brand_spec_body.pdf')
FINAL_PDF  = os.path.join(OUTPUT_DIR, 'Pankh_Website_Brand_Specification_Refactored.pdf')

# ── Fonts ───────────────────────────────────────────────────────────
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

FONT_DIR = '/usr/share/fonts/truetype'
pdfmetrics.registerFont(TTFont('Carlito', os.path.join(FONT_DIR, 'english', 'Carlito-Regular.ttf')))
pdfmetrics.registerFont(TTFont('Carlito-Bold', os.path.join(FONT_DIR, 'english', 'Carlito-Bold.ttf')))
pdfmetrics.registerFont(TTFont('Carlito-Italic', os.path.join(FONT_DIR, 'english', 'Carlito-Italic.ttf')))
pdfmetrics.registerFont(TTFont('Carlito-BoldItalic', os.path.join(FONT_DIR, 'english', 'Carlito-BoldItalic.ttf')))
pdfmetrics.registerFont(TTFont('SarasaMonoSC', os.path.join(FONT_DIR, 'chinese', 'SarasaMonoSC-Regular.ttf')))
pdfmetrics.registerFont(TTFont('SarasaMonoSC-Bold', os.path.join(FONT_DIR, 'chinese', 'SarasaMonoSC-Bold.ttf')))

from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily('Carlito', normal='Carlito', bold='Carlito-Bold', italic='Carlito-Italic', boldItalic='Carlito-BoldItalic')
registerFontFamily('SarasaMonoSC', normal='SarasaMonoSC', bold='SarasaMonoSC-Bold')

HEADING_FONT = 'Carlito-Bold'
BODY_FONT    = 'Carlito'
MONO_FONT    = 'Carlito'

# ── Styles ──────────────────────────────────────────────────────────
styles = getSampleStyleSheet()

sH1 = ParagraphStyle(
    'H1', parent=styles['Heading1'],
    fontName=HEADING_FONT, fontSize=22, leading=28,
    textColor=TEXT_PRIMARY, spaceBefore=24, spaceAfter=10,
    borderWidth=0, borderPadding=0,
)

sH2 = ParagraphStyle(
    'H2', parent=styles['Heading2'],
    fontName=HEADING_FONT, fontSize=16, leading=22,
    textColor=ACCENT, spaceBefore=18, spaceAfter=8,
)

sH3 = ParagraphStyle(
    'H3', parent=styles['Heading3'],
    fontName=HEADING_FONT, fontSize=13, leading=18,
    textColor=HEADER_FILL, spaceBefore=12, spaceAfter=6,
)

sBody = ParagraphStyle(
    'Body', parent=styles['Normal'],
    fontName=BODY_FONT, fontSize=10, leading=16,
    textColor=TEXT_PRIMARY, alignment=TA_JUSTIFY,
    spaceBefore=4, spaceAfter=6,
    wordWrap='CJK',
)

sBodyMuted = ParagraphStyle(
    'BodyMuted', parent=sBody,
    textColor=TEXT_MUTED, fontSize=9.5, leading=15,
)

sBullet = ParagraphStyle(
    'Bullet', parent=sBody,
    leftIndent=18, bulletIndent=6,
    spaceBefore=2, spaceAfter=2,
)

sBullet2 = ParagraphStyle(
    'Bullet2', parent=sBody,
    leftIndent=36, bulletIndent=24,
    fontSize=9.5, leading=14,
    spaceBefore=1, spaceAfter=1,
)

sTableHeader = ParagraphStyle(
    'TH', fontName=HEADING_FONT, fontSize=9.5, leading=13,
    textColor=colors.white, alignment=TA_LEFT,
)

sTableCell = ParagraphStyle(
    'TC', fontName=BODY_FONT, fontSize=9, leading=13,
    textColor=TEXT_PRIMARY, alignment=TA_LEFT,
    wordWrap='CJK',
)

sCaption = ParagraphStyle(
    'Caption', fontName=BODY_FONT, fontSize=8.5, leading=12,
    textColor=TEXT_MUTED, alignment=TA_LEFT,
    spaceBefore=4, spaceAfter=8,
)

sTOC_H1 = ParagraphStyle(
    'TOC1', fontName=HEADING_FONT, fontSize=12, leading=20,
    textColor=TEXT_PRIMARY, leftIndent=0,
)
sTOC_H2 = ParagraphStyle(
    'TOC2', fontName=BODY_FONT, fontSize=10, leading=16,
    textColor=TEXT_MUTED, leftIndent=20,
)

# ── Helper functions ────────────────────────────────────────────────
def h1(text):
    return Paragraph(text, sH1)

def h2(text):
    return Paragraph(text, sH2)

def h3(text):
    return Paragraph(text, sH3)

def body(text):
    return Paragraph(text, sBody)

def muted(text):
    return Paragraph(text, sBodyMuted)

def bullet(text, style=sBullet):
    return Paragraph(f'<bullet>•</bullet> {text}', style)

def bullet2(text):
    return Paragraph(f'<bullet>-</bullet> {text}', sBullet2)

def hr():
    return HRFlowable(width='100%', thickness=0.5, color=BORDER, spaceBefore=8, spaceAfter=8)

def spacer(h=8):
    return Spacer(1, h)

def section_card(elements):
    """Wrap a group of elements in a subtle background table to create a card feel."""
    inner = []
    for e in elements:
        inner.append([e])
    t = Table(inner, colWidths=[CONTENT_W - 10*mm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), SECTION_BG),
        ('LEFTPADDING', (0,0), (-1,-1), 12),
        ('RIGHTPADDING', (0,0), (-1,-1), 12),
        ('TOPPADDING', (0,0), (0,0), 10),
        ('BOTTOMPADDING', (-1,-1), (-1,-1), 10),
        ('ROUNDEDCORNERS', [4,4,4,4]),
    ]))
    return t

def kv_table(data, col_widths=None):
    """Create a key-value style table with header row."""
    cw = col_widths or [CONTENT_W * 0.30, CONTENT_W * 0.70]
    rows = []
    # Header
    rows.append([
        Paragraph('<b>Item</b>', sTableHeader),
        Paragraph('<b>Details</b>', sTableHeader),
    ])
    for k, v in data:
        rows.append([
            Paragraph(k, sTableCell),
            Paragraph(v, sTableCell),
        ])
    t = Table(rows, colWidths=cw)
    style_cmds = [
        ('BACKGROUND', (0,0), (-1,0), HEADER_FILL),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), HEADING_FONT),
        ('FONTSIZE', (0,0), (-1,0), 9.5),
        ('BOTTOMPADDING', (0,0), (-1,0), 8),
        ('TOPPADDING', (0,0), (-1,0), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
        ('GRID', (0,0), (-1,-1), 0.5, BORDER),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]
    # Stripe alternate rows
    for i in range(1, len(rows)):
        if i % 2 == 0:
            style_cmds.append(('BACKGROUND', (0,i), (-1,i), TABLE_STRIPE))
    t.setStyle(TableStyle(style_cmds))
    return t

def multi_col_table(data, num_cols=3):
    """Create a multi-column table for listing items in a grid."""
    # Reshape data into rows of num_cols
    rows = []
    row = []
    for item in data:
        row.append(Paragraph(item, sTableCell))
        if len(row) == num_cols:
            rows.append(row)
            row = []
    if row:
        while len(row) < num_cols:
            row.append(Paragraph('', sTableCell))
        rows.append(row)
    cw = [CONTENT_W / num_cols] * num_cols
    t = Table(rows, colWidths=cw)
    style_cmds = [
        ('GRID', (0,0), (-1,-1), 0.5, BORDER),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]
    for i in range(len(rows)):
        if i % 2 == 0:
            style_cmds.append(('BACKGROUND', (0,i), (-1,i), TABLE_STRIPE))
    t.setStyle(TableStyle(style_cmds))
    return t

# ── Page templates ──────────────────────────────────────────────────
def header_footer(canvas, doc):
    canvas.saveState()
    # Header line
    canvas.setStrokeColor(BORDER)
    canvas.setLineWidth(0.5)
    canvas.line(LEFT_M, PAGE_H - TOP_M + 8*mm, PAGE_W - RIGHT_M, PAGE_H - TOP_M + 8*mm)
    # Footer
    canvas.setFont(BODY_FONT, 8)
    canvas.setFillColor(TEXT_MUTED)
    canvas.drawString(LEFT_M, BOT_M - 8*mm, 'Pankh - Website & Brand Specification')
    canvas.drawRightString(PAGE_W - RIGHT_M, BOT_M - 8*mm, f'Page {doc.page}')
    canvas.restoreState()

# ── Build Document ──────────────────────────────────────────────────
doc = SimpleDocTemplate(
    BODY_PDF,
    pagesize=A4,
    leftMargin=LEFT_M, rightMargin=RIGHT_M,
    topMargin=TOP_M, bottomMargin=BOT_M,
    title='Pankh Website & Brand Specification',
    author='Pankh',
)

story = []

# ────────────────────────────────────────────────────────────────────
# TABLE OF CONTENTS (placeholder — we add a TOC flowable)
# ────────────────────────────────────────────────────────────────────
story.append(h1('Table of Contents'))
story.append(spacer(6))
toc = TableOfContents()
toc.levelStyles = [sTOC_H1, sTOC_H2]
story.append(toc)
story.append(PageBreak())

# ════════════════════════════════════════════════════════════════════
# SECTION 1: EXECUTIVE SUMMARY
# ════════════════════════════════════════════════════════════════════
story.append(h1('1. Executive Summary'))
story.append(spacer(4))
story.append(body(
    'This document defines the complete brand identity, content strategy, website architecture, technical stack, '
    'and design direction for <b>Pankh</b> — a Product Engineering, AI Innovation, and Financial Technology Company. '
    'Unlike traditional software development agencies, Pankh operates at the intersection of product engineering, '
    'artificial intelligence, and financial technology, serving founders, startups, SMEs, enterprises, and financial '
    'institutions who need to transform ambitious ideas into scalable, intelligent products and platforms.'
))
story.append(spacer(4))
story.append(body(
    'The website must communicate <b>trust, technical excellence, business understanding, product thinking, innovation, '
    'and long-term partnership</b>. Visitors should immediately perceive Pankh as a company capable of building '
    'mission-critical systems, AI solutions, financial platforms, and scalable digital products — not merely a '
    'vendor that writes code, but a strategic technology partner that understands business outcomes.'
))
story.append(spacer(4))
story.append(body(
    'Pankh operates in two parallel directions: a <b>Services Business</b> that helps clients validate ideas, design '
    'products, build software, automate workflows, implement AI, modernize legacy systems, scale platforms, and '
    'maintain applications; and a <b>Products Business</b> that builds proprietary SaaS products, AI products, '
    'agentic systems, mobile applications, Chrome extensions, developer tools, FinTech products, and internal platforms. '
    'This dual model is a key differentiator and must be clearly communicated throughout the website.'
))
story.append(spacer(4))
story.append(body(
    'This specification is organized into clearly separated concerns: brand identity, competitive differentiation, '
    'website architecture, page-level content strategy, trust and conversion optimization, AI assistant requirements, '
    'SEO strategy, technical architecture, and design direction. Each section provides actionable guidance for '
    'implementation while preserving creative latitude for the design and engineering teams.'
))

# ════════════════════════════════════════════════════════════════════
# SECTION 2: BRAND IDENTITY
# ════════════════════════════════════════════════════════════════════
story.append(h1('2. Brand Identity'))
story.append(spacer(4))

story.append(h2('2.1 Brand Positioning'))
story.append(body(
    'The brand positioning defines how Pankh presents itself to the market and distinguishes itself from generic '
    'software agencies. Every element of the website — from copy to visual design to interaction patterns — '
    'must reinforce these positioning statements consistently.'
))

story.append(h3('Primary Statement'))
story.append(section_card([
    body('<b>"Building Intelligent Products, Financial Systems, and AI-Powered Businesses."</b>')
]))

story.append(h3('Secondary Statement'))
story.append(section_card([
    body(
        '"We partner with founders, startups, and enterprises to design, build, automate, and scale products that '
        'create lasting business value. From MVPs to enterprise platforms, from AI agents to financial infrastructure, '
        'we turn ambitious ideas into reality."'
    )
]))

story.append(h2('2.2 Mission'))
story.append(body(
    'To empower businesses with intelligent technology that drives growth, efficiency, and innovation. '
    'This mission statement should guide all website messaging, ensuring that every section and page connects '
    'back to the core promise of empowerment through technology. The website should make visitors feel that '
    'partnering with Pankh means gaining a technology ally, not just a service provider.'
))

story.append(h2('2.3 Vision'))
story.append(body(
    'To become a global technology company building AI-native products, financial infrastructure, and autonomous '
    'business systems. This long-term vision positions Pankh beyond project-based services toward a future where '
    'the company creates foundational technology that powers other businesses. The website should hint at this '
    'ambition through the Products section and Innovation Lab content.'
))

story.append(h2('2.4 Core Values'))
story.append(body(
    'The following core values must be reflected in both the content and the visual experience of the website. '
    'They represent the cultural and operational principles that differentiate Pankh from typical agencies.'
))
story.append(kv_table([
    ('Engineering Excellence', 'Build for scale, security, and maintainability. Every product and system must be engineered to withstand real-world demands and grow with the business.'),
    ('Customer Obsession', 'Focus on business outcomes, not just deliverables. Pankh measures success by the impact its work has on client businesses.'),
    ('Innovation', 'Continuously explore new technologies. Stay ahead of the curve by investing in AI, agentic systems, and emerging paradigms.'),
    ('Ownership', 'Act like partners, not vendors. Take responsibility for the success of the products and systems being built.'),
    ('Simplicity', 'Create elegant solutions for complex problems. Avoid over-engineering; seek clarity and efficiency in every design and code decision.'),
    ('Trust', 'Build long-term relationships. The goal is not a one-time transaction but a sustained partnership that grows over time.'),
]))

story.append(h2('2.5 Target Audience'))
story.append(body(
    'The website must address five distinct audience segments, each with different needs, expectations, and '
    'decision-making processes. Content and navigation should make it easy for each segment to find relevant '
    'information quickly and feel that Pankh understands their specific challenges.'
))
story.append(kv_table([
    ('Founders', 'People with ideas who need execution. They need a trusted technical partner who can validate their concept and bring it to life. Key concerns: speed, cost, quality, and finding a team that thinks like a co-founder rather than a contractor.'),
    ('Startups', 'Need MVPs, product teams, and technical leadership. They are scaling fast and need a partner who can move at their pace while maintaining engineering quality. Key concerns: speed to market, technical debt management, and team augmentation.'),
    ('SMEs', 'Need digital transformation and automation. They have existing processes that need modernizing and want a partner who understands both technology and business operations. Key concerns: ROI, minimal disruption, and measurable efficiency gains.'),
    ('Enterprises', 'Need scalable software and modernization. They operate complex systems and need a partner who can navigate enterprise architecture, compliance, and large-scale migrations. Key concerns: security, compliance, integration, and proven track record.'),
    ('Financial Institutions', 'Need FinTech platforms and operational systems. They operate in highly regulated environments and require deep domain expertise. Key concerns: regulatory compliance, data security, audit trails, and domain-specific knowledge.'),
]))

# ════════════════════════════════════════════════════════════════════
# SECTION 3: COMPETITIVE DIFFERENTIATION
# ════════════════════════════════════════════════════════════════════
story.append(h1('3. Competitive Differentiation'))
story.append(spacer(4))

story.append(h2('3.1 Unique Differentiators'))
story.append(body(
    'Most agencies only understand software. Pankh combines multiple disciplines into a single partner, enabling '
    'the company to solve business problems rather than simply deliver code. The website must make this distinction '
    'immediately clear — not as a marketing claim, but as a demonstrated capability through case studies, '
    'product showcases, and industry-specific expertise.'
))
story.append(spacer(4))

diff_items = [
    'Product Engineering — end-to-end product thinking from validation to scale',
    'AI Expertise — not just integration but AI-native architecture and agentic systems',
    'Agentic Systems — autonomous workflows that operate independently, reducing human overhead',
    'Business Understanding — technology decisions driven by business outcomes',
    'Financial Domain Expertise — deep knowledge of fund accounting, lending, payments, and compliance',
    'Enterprise Architecture — experience with complex, large-scale systems and migrations',
    'Modern Cloud Engineering — cloud-native infrastructure designed for reliability and scale',
]
for d in diff_items:
    story.append(bullet(d))

story.append(h2('3.2 Industry Expertise'))
story.append(body(
    'Pankh has deep expertise across multiple industries, with particular strength in financial services and '
    'FinTech. The website should present this expertise through dedicated industry sections with interactive '
    'cards, case studies, and relevant product demonstrations.'
))

industry_data = [
    ('Financial Services', 'Fund Accounting, Asset Management, Lending, Invoice Finance, Supply Chain Finance, Factoring, Wealth Management, Treasury Systems'),
    ('FinTech', 'Digital Lending, Embedded Finance, Payments, Financial Operations, Risk Systems'),
    ('Enterprise', 'Internal Platforms, Workflow Systems, Operations Automation'),
    ('Healthcare', 'Patient Management, Clinical Workflows, Compliance Systems'),
    ('Manufacturing', 'Process Automation, Supply Chain Optimization, Quality Systems'),
    ('Logistics', 'Fleet Management, Route Optimization, Warehouse Systems'),
    ('Retail', 'E-commerce Platforms, Inventory Management, POS Systems'),
    ('SaaS', 'Multi-tenant Platforms, Subscription Systems, API Products'),
]
story.append(kv_table(industry_data))

# ════════════════════════════════════════════════════════════════════
# SECTION 4: WEBSITE ARCHITECTURE
# ════════════════════════════════════════════════════════════════════
story.append(h1('4. Website Architecture'))
story.append(spacer(4))

story.append(h2('4.1 Site Map'))
story.append(body(
    'The website is structured around ten primary sections, each serving a distinct audience need and business '
    'objective. The navigation should be clean and intuitive, allowing visitors to reach any section within two '
    'clicks. The site map below represents the top-level architecture; sub-pages are detailed in Section 5.'
))

sitemap_data = [
    ('Home', 'Landing page with hero, trust signals, services overview, and CTAs'),
    ('Services', 'Detailed service pages for each core offering'),
    ('Solutions', 'Business-outcome-oriented solution pages'),
    ('Products', 'Showcase of Pankh\'s proprietary products'),
    ('Case Studies', 'Client success stories with measurable outcomes'),
    ('Innovation Lab', 'Experimental work, research, and prototypes'),
    ('Resources', 'Blog, whitepapers, guides, and industry insights'),
    ('About', 'Company story, mission, values, and team'),
    ('Careers', 'Open positions, culture, and benefits'),
    ('Contact', 'Contact form, discovery call booking, and AI assistant'),
]
story.append(kv_table(sitemap_data))

story.append(h2('4.2 Navigation Principles'))
story.append(body(
    'The navigation system should follow these principles to ensure optimal user experience and conversion: '
    'the primary navigation must be sticky and accessible from any page; mega-menus should be used for sections '
    'with sub-pages (Services, Solutions, Products); mobile navigation should be a slide-out drawer with '
    'identical structure to desktop; and CTAs should be visible from every page, particularly "Book Discovery Call."'
))
story.append(spacer(4))
nav_principles = [
    'Primary nav: sticky header with logo, section links, and a prominent CTA button',
    'Mega-menus for Services (7 sub-pages), Solutions (7 sub-pages), and Products (4 categories)',
    'Mobile: slide-out drawer with full navigation tree',
    'CTAs visible from every page: "Book Discovery Call" in header, contextual CTAs in body',
    'Breadcrumb navigation for sub-pages to maintain orientation',
    'Footer: sitemap links, social links, newsletter signup, legal pages',
]
for p in nav_principles:
    story.append(bullet(p))

# ════════════════════════════════════════════════════════════════════
# SECTION 5: PAGE-LEVEL CONTENT STRATEGY
# ════════════════════════════════════════════════════════════════════
story.append(h1('5. Page-Level Content Strategy'))
story.append(spacer(4))

# ── 5.1 Home ──
story.append(h2('5.1 Home Page'))
story.append(body(
    'The home page is the primary conversion gateway. It must immediately communicate Pankh\'s value proposition, '
    'establish trust, and guide visitors toward taking action. Every section should answer the visitor\'s implicit '
    'question: "Why should I trust this company with my product or platform?"'
))

story.append(h3('Hero Section'))
story.append(section_card([
    body('<b>Headline:</b> "From Idea to Intelligent Product."'),
    spacer(4),
    body('<b>Subheadline:</b> "We design, build, automate, and scale software products, AI systems, and financial platforms for ambitious businesses."'),
    spacer(4),
    body('<b>Primary CTA:</b> Book Discovery Call'),
    body('<b>Secondary CTA:</b> View Our Work'),
    body('<b>Tertiary CTA:</b> Explore Products'),
    spacer(4),
    muted('Include premium animations and modern interactions. The hero should feel cinematic yet purposeful.'),
]))

story.append(h3('Trust Section'))
story.append(body(
    'Positioned immediately after the hero, this section provides social proof and credibility markers. '
    'The data should be presented as animated counters or highlighted metrics, not static text. Client logos '
    'should be displayed in a horizontal carousel if available.'
))
trust_metrics = [
    ('Industries Served', 'Number of industries with active engagements'),
    ('Technologies Used', 'Count of technology stacks in active production use'),
    ('Product Categories', 'Range of product types built (SaaS, Mobile, AI, etc.)'),
    ('Years of Combined Experience', 'Aggregate team experience across engineering and product'),
    ('Countries Served', 'Geographic reach of client base'),
    ('Systems Delivered', 'Total production systems deployed and maintained'),
]
story.append(kv_table(trust_metrics))

story.append(h3('Services Overview'))
story.append(body(
    'A high-level preview of Pankh\'s core service areas, each linking to its dedicated page. Each service card '
    'should include a brief description and a "Learn More" CTA. The full service details are in Section 5.2.'
))
services_overview = [
    ('Product Development', 'End-to-end software development from ideation to production deployment and ongoing support.'),
    ('AI & Agentic Systems', 'Autonomous AI solutions including agent frameworks, RAG pipelines, and intelligent workflow automation.'),
    ('Workflow Automation', 'Business process automation that eliminates manual bottlenecks and improves operational efficiency.'),
    ('FinTech Engineering', 'Financial platforms and products built with domain expertise in lending, payments, and compliance.'),
    ('Cloud & DevOps', 'Scalable infrastructure design, migration, and management on AWS, Azure, and GCP.'),
    ('Maintenance & Support', 'Long-term technical partnership including monitoring, optimization, and evolutionary architecture.'),
]
story.append(kv_table(services_overview))

story.append(h3('Why Pankh'))
story.append(body(
    'This section directly addresses the "why us" question with concise, differentiated value propositions. '
    'Each point should be supported by visual design that reinforces the message rather than relying on stock imagery.'
))
why_pankh = [
    ('Builders, Not Vendors', 'Pankh builds products itself rather than outsourcing or acting as a pass-through. This means direct accountability and deep technical ownership.'),
    ('Business + Technology', 'Strong technical capability paired with genuine business understanding. Technology decisions are always grounded in business outcomes.'),
    ('AI Native', 'Modern AI-first architecture rather than bolted-on AI features. Systems are designed from the ground up to leverage AI capabilities.'),
    ('Financial Expertise', 'Deep FinTech experience across fund accounting, lending, payments, and compliance that most agencies simply do not possess.'),
    ('Long-Term Partnership', 'Support extends well beyond launch. Pankh invests in ongoing relationships that grow with the client\'s business.'),
]
story.append(kv_table(why_pankh))

story.append(h3('Product Showcase'))
story.append(body(
    'Featured internal products demonstrating Pankh\'s ability to build and ship its own products. This section '
    'is critical for credibility — it proves that Pankh doesn\'t just advise or consult, but actually builds '
    'and maintains production software. Products should be organized by category with filtering.'
))
product_cats = ['SaaS', 'Mobile Apps', 'Chrome Extensions', 'AI Products', 'FinTech Products', 'Developer Tools']
story.append(body('Product categories: ' + ', '.join(product_cats)))
story.append(spacer(4))
story.append(body('Each product card should include:'))
prod_card_items = [
    'Product name and tagline description',
    'Screenshots or interface previews',
    'Core features list (3-5 key features)',
    'Current status (Live / Beta / Coming Soon)',
    'Links to product page or live demo',
]
for item in prod_card_items:
    story.append(bullet(item))

story.append(h3('Development Process'))
story.append(body(
    'An interactive timeline showing Pankh\'s nine-step development process from discovery through ongoing support. '
    'This section builds confidence by showing that Pankh follows a structured, repeatable methodology rather than '
    'ad-hoc development.'
))
process_steps = [
    ('1. Discovery', 'Understand the business problem, users, and constraints through stakeholder interviews and market analysis.'),
    ('2. Product Strategy', 'Define the product roadmap, feature prioritization, and success metrics.'),
    ('3. Architecture', 'Design the technical architecture including system design, data models, and integration points.'),
    ('4. Design', 'Create UI/UX designs with user flows, wireframes, and high-fidelity prototypes.'),
    ('5. Development', 'Build the product using agile sprints with continuous integration and regular demos.'),
    ('6. Testing', 'Comprehensive QA including unit tests, integration tests, performance tests, and security audits.'),
    ('7. Launch', 'Production deployment with monitoring, rollback plans, and launch-day support.'),
    ('8. Scale', 'Performance optimization, infrastructure scaling, and feature expansion based on user feedback.'),
    ('9. Support', 'Ongoing maintenance, monitoring, incident response, and evolutionary architecture updates.'),
]
story.append(kv_table(process_steps))

story.append(h3('Startup Launch Program'))
story.append(body(
    'A dedicated section targeting founders and early-stage startups. This is a high-conversion section that '
    'addresses a specific audience segment with a tailored offering.'
))
story.append(section_card([
    body('<b>Headline:</b> "Turn Your Idea Into Reality"'),
    spacer(4),
    body('<b>Description:</b> For founders who know what they want but need a world-class team to execute.'),
    spacer(4),
    body('<b>Program Includes:</b> Idea Validation, Product Planning, UI/UX Design, Development, Cloud Setup, Launch, Post-Launch Support'),
    spacer(4),
    body('<b>Goal:</b> Launch MVPs in weeks, not years.'),
]))

story.append(h3('CTO-as-a-Service'))
story.append(body(
    'For startups without technical leadership, this offering provides fractional CTO services. It addresses a '
    'common gap in early-stage companies and positions Pankh as a strategic partner rather than a coding shop.'
))
cto_items = [
    'Technical Strategy and architecture decision-making',
    'Architecture Reviews for existing systems and planned builds',
    'Team Hiring Support including technical interviews and team structure',
    'Product Roadmaps aligned with business objectives',
    'Vendor Evaluation for third-party services and infrastructure',
    'Scaling Guidance for growth-stage technical challenges',
]
for item in cto_items:
    story.append(bullet(item))

story.append(h3('Final CTA'))
story.append(section_card([
    body('<b>Headline:</b> "Let\'s Build Something Exceptional"'),
    spacer(4),
    body('<b>CTA Button:</b> Book Consultation'),
]))

# ── 5.2 Services ──
story.append(h2('5.2 Service Pages'))
story.append(body(
    'Each service area gets a dedicated page with consistent structure. The pages are designed to be both '
    'informational and conversion-oriented, guiding visitors from understanding the service to taking action. '
    'The following seven service pages are required.'
))

service_pages = [
    'Product Engineering',
    'AI & Agentic Systems',
    'Automation',
    'FinTech Solutions',
    'Mobile Development',
    'Cloud & DevOps',
    'Support & Maintenance',
]
story.append(body('Required service pages:'))
for s in service_pages:
    story.append(bullet(s))
story.append(spacer(4))

story.append(body('Each service page must include the following sections in order:'))
service_page_sections = [
    ('Business Problems', 'Specific pain points this service addresses, written from the client\'s perspective.'),
    ('Solutions', 'How Pankh approaches and solves these problems, with methodology and approach.'),
    ('Benefits', 'Tangible outcomes clients can expect: time saved, cost reduced, risk mitigated, etc.'),
    ('Technologies', 'Technology stack used for this service, with brief justification for each choice.'),
    ('Delivery Process', 'Step-by-step engagement model from kickoff to delivery and handover.'),
    ('FAQs', 'Common questions and concerns specific to this service area.'),
    ('CTA', 'Contextual call-to-action to book a discovery call or request a proposal.'),
]
story.append(kv_table(service_page_sections))

# ── 5.3 Solutions ──
story.append(h2('5.3 Solutions Pages'))
story.append(body(
    'Solutions pages are organized by business outcome rather than by service type. This structure matches '
    'how decision-makers think about their problems — they don\'t start by looking for "AI services" or '
    '"cloud engineering"; they start by looking for solutions to "we need to launch our startup" or "we need '
    'to automate our operations." Each solution page maps business problems to the relevant Pankh services.'
))
solution_pages = [
    ('Startup Launch', 'Comprehensive support from idea validation through MVP launch, combining product strategy, design, development, and deployment.'),
    ('Digital Transformation', 'Modernizing legacy systems and processes for the digital age, including workflow automation and platform migration.'),
    ('Enterprise Automation', 'Automating complex enterprise workflows to reduce manual overhead and improve operational consistency.'),
    ('AI Transformation', 'Integrating AI capabilities into existing products and operations, from chatbots to autonomous decision systems.'),
    ('FinTech Platforms', 'Building financial platforms with domain expertise in lending, payments, compliance, and risk management.'),
    ('Product Modernization', 'Upgrading existing products with modern architecture, improved UX, and new capabilities.'),
    ('Legacy System Migration', 'Planning and executing migrations from outdated systems to modern, maintainable platforms.'),
]
story.append(kv_table(solution_pages))

# ── 5.4 Products ──
story.append(h2('5.4 Products Page'))
story.append(body(
    'The Products page showcases Pankh\'s proprietary products, serving as proof of the company\'s ability to '
    'conceive, build, ship, and maintain real software. This page is a powerful credibility tool — it '
    'demonstrates that Pankh doesn\'t just build for others but also builds and operates its own products.'
))
story.append(spacer(4))
story.append(body('Products should be organized into four categories:'))

product_categories = [
    ('Live Products', 'Currently in production with active users. Include live links and real metrics where possible.'),
    ('Beta Products', 'In testing with early adopters. Include feature previews and signup for early access.'),
    ('Upcoming Products', 'In development or planned. Include descriptions and expected launch timelines.'),
    ('Research Projects', 'Exploratory work in the Innovation Lab. Include conceptual descriptions and technical approaches.'),
]
story.append(kv_table(product_categories))

story.append(body('Each product page should include:'))
product_detail = [
    'Overview with product positioning and target audience',
    'Screenshots or interface previews (multiple views)',
    'Feature list organized by category (core, advanced, enterprise)',
    'Architecture overview showing key technical decisions',
    'Technology stack with justification for major choices',
    'Roadmap with upcoming features and planned improvements',
    'Business use cases demonstrating real-world application',
]
for p in product_detail:
    story.append(bullet(p))

# ── 5.5 Innovation Lab ──
story.append(h2('5.5 Innovation Lab'))
story.append(body(
    'The Innovation Lab page showcases experimental work and forward-looking research. It positions Pankh as '
    'a company that invests in the future, not just in current client work. This page attracts technically '
    'sophisticated visitors and demonstrates thought leadership. Where possible, include interactive demos '
    'and prototypes that visitors can engage with directly.'
))
story.append(spacer(4))
research_areas = [
    'Agentic AI — autonomous agents that plan, reason, and execute complex multi-step tasks',
    'Autonomous Workflows — self-orchestrating business processes that adapt to changing conditions',
    'Financial Infrastructure — next-generation platforms for payments, lending, and compliance',
    'Tokenization — exploring digital asset representation and decentralized finance applications',
    'Knowledge Systems — RAG-based platforms for enterprise knowledge management and retrieval',
    'AI Assistants — context-aware assistants for specific business functions and domains',
    'Productivity Tools — intelligent tools that augment human capabilities in daily work',
    'Capital Markets Technology — platforms for trading, risk analysis, and portfolio management',
]
for r in research_areas:
    story.append(bullet(r))

# ── 5.6 Case Studies ──
story.append(h2('5.6 Case Studies'))
story.append(body(
    'Case studies are among the most powerful conversion tools on the website. They provide concrete evidence '
    'of Pankh\'s capabilities through real outcomes. Each case study should follow a consistent narrative '
    'structure that takes the reader from problem to solution to measurable results. Filter by industry should '
    'be available to help visitors find relevant examples.'
))
story.append(spacer(4))
case_study_structure = [
    ('Challenge', 'What problem was the client facing? Include business context and constraints.'),
    ('Approach', 'How did Pankh analyze and plan the solution? Include methodology and key decisions.'),
    ('Architecture', 'Technical architecture designed for the solution, with diagrams where appropriate.'),
    ('Implementation', 'How was the solution built? Include timeline, team composition, and methodology.'),
    ('Results', 'Measurable outcomes: performance improvements, cost savings, time reductions, etc.'),
    ('Business Impact', 'How the results translated into business value: revenue, efficiency, risk reduction.'),
    ('Technologies', 'Complete technology stack used, with rationale for key choices.'),
    ('Screenshots', 'Visual evidence of the solution in production (with client permission).'),
    ('Metrics', 'Quantitative KPIs: load time, uptime, transaction volume, user adoption, etc.'),
]
story.append(kv_table(case_study_structure))

# ── 5.7 Resources ──
story.append(h2('5.7 Resources'))
story.append(body(
    'The Resources section establishes thought leadership and drives organic traffic through SEO-optimized '
    'content. It should be organized by content type and topic, with search and filtering capabilities. '
    'Each resource should include social sharing buttons, related content suggestions, and newsletter signup prompts.'
))
resource_types = [
    ('Blog', 'Regular posts on technology, product development, and industry trends.'),
    ('Research Papers', 'In-depth technical papers on AI, FinTech, and product engineering topics.'),
    ('Whitepapers', 'Comprehensive guides on specific technologies or business problems.'),
    ('Industry Insights', 'Analysis and commentary on trends in FinTech, AI, and enterprise software.'),
    ('Engineering Articles', 'Deep dives into technical implementations, architecture decisions, and best practices.'),
    ('AI Articles', 'Explorations of AI techniques, agent frameworks, and practical applications.'),
    ('FinTech Insights', 'Domain-specific content on financial technology, regulation, and market dynamics.'),
    ('Product Building Guides', 'Practical guides for founders and product teams on building and scaling products.'),
]
story.append(kv_table(resource_types))

# ── 5.8 About ──
story.append(h2('5.8 About Page'))
story.append(body(
    'The About page tells the Pankh story and positions the company as a team of engineers, architects, '
    'innovators, and business-minded technologists. It should feel authentic and personal, not corporate. '
    'The page should convey that Pankh is built by people who genuinely care about technology and business outcomes.'
))
story.append(spacer(4))
about_sections = [
    'Mission — why Pankh exists and what drives the team',
    'Vision — where Pankh is heading in the long term',
    'Values — the principles that guide every decision',
    'Leadership — profiles of key leaders with professional backgrounds',
    'Team — highlights of the engineering and product team\'s expertise',
    'Culture — what it\'s like to work at Pankh, with authentic stories and photos',
    'Future Vision — Pankh\'s ambitions for the next decade',
]
for a in about_sections:
    story.append(bullet(a))

# ── 5.9 Careers ──
story.append(h2('5.9 Careers Page'))
story.append(body(
    'The Careers page serves dual purposes: attracting top engineering talent and reinforcing the company\'s '
    'technical culture. It should feel modern and engineering-focused, reflecting the same quality standards '
    'as the rest of the website.'
))
careers_sections = [
    'Open Positions — filterable by role, location, and department',
    'Why Join Us — compelling reasons targeting top-tier engineers and product people',
    'Culture — authentic stories and photos showing the work environment',
    'Benefits — comprehensive benefits package with clear descriptions',
    'Growth Opportunities — career paths, learning budgets, and mentorship programs',
    'Application Form — streamlined application process with resume upload and role selection',
]
for c in careers_sections:
    story.append(bullet(c))

# ── 5.10 Contact ──
story.append(h2('5.10 Contact Page'))
story.append(body(
    'The Contact page is a critical conversion point. It should offer multiple ways to engage, catering to '
    'different visitor preferences and stages of the buying journey. The page must be designed to minimize '
    'friction and maximize form completion rates.'
))
story.append(spacer(4))
story.append(h3('Contact Form Fields'))
form_fields = [
    ('Name', 'Full name of the contact person (required)'),
    ('Company', 'Organization or company name (required)'),
    ('Email', 'Business email address (required, with validation)'),
    ('Phone', 'Phone number with country code (optional but encouraged)'),
    ('Budget', 'Estimated project budget range (dropdown selection)'),
    ('Timeline', 'Expected project timeline (dropdown selection)'),
    ('Project Description', 'Free-text description of the project or need (required, min 50 characters)'),
]
story.append(kv_table(form_fields))

story.append(h3('Additional Contact Features'))
contact_features = [
    'Discovery Call Booking via Calendly integration with available time slots',
    'Direct email address for general inquiries',
    'LinkedIn profile link for professional networking',
    'WhatsApp contact for quick conversations',
    'Office location with map integration',
]
for cf in contact_features:
    story.append(bullet(cf))

# ════════════════════════════════════════════════════════════════════
# SECTION 6: TRUST & CONVERSION OPTIMIZATION
# ════════════════════════════════════════════════════════════════════
story.append(h1('6. Trust & Conversion Optimization'))
story.append(spacer(4))

story.append(body(
    'Beyond the page-level content, the website must include dedicated trust-building and conversion-optimization '
    'features. These elements should be strategically placed throughout the site to capture leads at various '
    'stages of the decision-making process, from casual browsing to active evaluation.'
))
story.append(spacer(4))

trust_features = [
    ('Consultation Booking', 'Prominent CTAs throughout the site for booking a free discovery call or consultation.'),
    ('Project Estimator', 'Interactive tool that provides rough project cost and timeline estimates based on user inputs.'),
    ('ROI Calculator', 'Calculator showing potential return on investment from Pankh\'s services based on industry benchmarks.'),
    ('Company Profile Download', 'Gated PDF download of the company profile for visitors who want comprehensive information.'),
    ('Capability Deck Download', 'Gated PDF download of the capability deck for enterprise procurement processes.'),
    ('Newsletter Signup', 'Non-intrusive signup forms for regular content updates and industry insights.'),
    ('Lead Magnets', 'Downloadable resources (templates, checklists, frameworks) exchanged for contact information.'),
    ('Project Requirement Wizard', 'Interactive step-by-step wizard that collects project requirements and generates a brief.'),
    ('Interactive Contact Form', 'Smart form with dynamic fields based on the visitor\'s selected service or solution area.'),
]
story.append(kv_table(trust_features))

# ════════════════════════════════════════════════════════════════════
# SECTION 7: AI CONSULTATION ASSISTANT
# ════════════════════════════════════════════════════════════════════
story.append(h1('7. AI Consultation Assistant'))
story.append(spacer(4))

story.append(body(
    'The website should include an AI-powered consultation assistant that acts as a virtual front door to Pankh. '
    'This assistant should be available across all pages and serve as both a lead qualification tool and a '
    'helpful resource for visitors exploring Pankh\'s services. The assistant should feel intelligent and '
    'context-aware, not like a generic chatbot.'
))
story.append(spacer(4))

ai_capabilities = [
    ('Answer Questions', 'Respond to questions about Pankh\'s services, pricing approach, and capabilities with accurate, context-aware answers.'),
    ('Explain Services', 'Provide detailed explanations of each service area, including use cases and relevant case studies.'),
    ('Guide Prospects', 'Help visitors navigate the website and find the information most relevant to their needs and stage in the buying journey.'),
    ('Collect Requirements', 'Gather initial project requirements through a conversational interface, reducing form friction.'),
    ('Schedule Meetings', 'Integrate with the booking system to schedule discovery calls directly from the chat interface.'),
]
story.append(kv_table(ai_capabilities))

story.append(body(
    'The assistant should be designed with the following principles: it should be clearly branded as a Pankh AI '
    'assistant (not a third-party tool); it should have a non-intrusive persistent presence (floating action button); '
    'it should respect visitor privacy and not require personal information to start a conversation; and it should '
    'seamlessly hand off to a human when the conversation reaches a point requiring human judgment or when the '
    'visitor explicitly requests it.'
))

# ════════════════════════════════════════════════════════════════════
# SECTION 8: SEO STRATEGY
# ════════════════════════════════════════════════════════════════════
story.append(h1('8. SEO Strategy'))
story.append(spacer(4))

story.append(h2('8.1 Target Keywords'))
story.append(body(
    'The following primary keywords should be targeted across the website. Each keyword should have a '
    'dedicated landing page or be prominently featured on a relevant service or solution page. Content should '
    'be optimized for search intent, not just keyword matching.'
))
keywords = [
    'Software Development Company',
    'Product Engineering Company',
    'AI Development Company',
    'Agentic AI Development',
    'FinTech Development Company',
    'Workflow Automation Services',
    'CTO as a Service',
    'MVP Development',
]
story.append(multi_col_table(keywords, num_cols=2))

story.append(h2('8.2 Technical SEO Requirements'))
story.append(body(
    'The website must implement the following technical SEO features to ensure maximum visibility and '
    'crawlability by search engines. These are baseline requirements and should be supplemented with '
    'ongoing content optimization and link-building strategies.'
))
seo_reqs = [
    ('XML Sitemap', 'Auto-generated sitemap submitted to Google Search Console and Bing Webmaster Tools.'),
    ('Structured Data', 'Schema.org markup for Organization, Service, Product, Article, and FAQ pages.'),
    ('Open Graph Tags', 'OG meta tags for social media sharing with custom images and descriptions per page.'),
    ('Schema Markup', 'JSON-LD structured data for rich snippets in search results.'),
    ('Dynamic Metadata', 'Page-specific title, description, and keyword metadata generated from CMS content.'),
    ('Canonical URLs', 'Proper canonical tags to prevent duplicate content issues across pages.'),
    ('Page Speed', 'Core Web Vitals optimization targeting LCP < 2.5s, FID < 100ms, CLS < 0.1.'),
]
story.append(kv_table(seo_reqs))

# ════════════════════════════════════════════════════════════════════
# SECTION 9: TECHNICAL ARCHITECTURE
# ════════════════════════════════════════════════════════════════════
story.append(h1('9. Technical Architecture'))
story.append(spacer(4))

story.append(h2('9.1 Core Technology Stack'))
story.append(body(
    'The following technology stack has been selected to ensure performance, maintainability, developer '
    'experience, and alignment with modern web development best practices. All technology choices should be '
    'justified by their contribution to the website\'s goals, not by trendiness alone.'
))

tech_stack = [
    ('Framework', 'Next.js (latest) \u2014 Server-side rendering, static generation, API routes, and excellent developer experience.'),
    ('Language', 'TypeScript \u2014 Type safety, better IDE support, fewer runtime errors, and improved code maintainability.'),
    ('Styling', 'Tailwind CSS + ShadCN UI \u2014 Utility-first CSS with consistent component library for rapid, consistent development.'),
    ('Animations', 'Framer Motion \u2014 Production-grade React animations with gesture support and layout animations.'),
    ('CMS', 'Sanity or Payload CMS \u2014 Headless CMS for content management with real-time collaboration and flexible content modeling.'),
]
story.append(kv_table(tech_stack))

story.append(h2('9.2 Technology Showcase'))
story.append(body(
    'The following technology categories represent Pankh\'s areas of expertise. These should be displayed on '
    'the website\'s Technology Stack section to demonstrate breadth and depth of capability.'
))

tech_categories = [
    ('Frontend', 'React, Next.js, Angular'),
    ('Backend', 'Node.js, Python, Django, .NET'),
    ('Databases', 'PostgreSQL, SQL Server, MongoDB'),
    ('Cloud', 'AWS, Azure, GCP'),
    ('AI / ML', 'OpenAI, Claude, LangGraph, MCP, RAG, Agent Frameworks'),
    ('DevOps', 'Docker, Kubernetes, CI/CD Pipelines'),
]
story.append(kv_table(tech_categories))

story.append(h2('9.3 Infrastructure & Operations'))
infra_reqs = [
    ('Analytics', 'Google Analytics + PostHog \u2014 Combined analytics for traffic analysis and product analytics with session replay.'),
    ('Performance', 'Lighthouse Score 90+ \u2014 Target 90+ across all four Lighthouse categories: Performance, Accessibility, Best Practices, SEO.'),
    ('Accessibility', 'WCAG Compliant \u2014 WCAG 2.1 AA compliance as minimum standard for all pages and components.'),
    ('Responsive', 'Mobile First \u2014 Mobile-first design and development with progressive enhancement for larger viewports.'),
]
story.append(kv_table(infra_reqs))

# ════════════════════════════════════════════════════════════════════
# SECTION 10: DESIGN DIRECTION
# ════════════════════════════════════════════════════════════════════
story.append(h1('10. Design Direction'))
story.append(spacer(4))

story.append(h2('10.1 Design Principles'))
story.append(body(
    'The design must feel premium, modern, enterprise-grade, innovative, trustworthy, clean, and fast. '
    'These are not just aesthetic preferences but strategic requirements. The design is the first and most '
    'powerful signal of Pankh\'s capabilities. If the website looks generic, visitors will assume the work is generic.'
))
story.append(spacer(4))

design_principles = [
    ('Premium', 'Every pixel should convey quality. No rough edges, no misalignments, no placeholder content. The visual experience should feel crafted and intentional.'),
    ('Modern', 'Use contemporary design patterns: subtle gradients, micro-interactions, purposeful animation, clean typography, and generous whitespace. Avoid dated design tropes.'),
    ('Enterprise Grade', 'The website should feel like it belongs to a company that builds for Fortune 500 clients. This means polish, consistency, and attention to detail at every level.'),
    ('Innovative', 'The design should hint at Pankh\'s technical sophistication through interactive elements, smooth transitions, and thoughtful use of technology.'),
    ('Trustworthy', 'Professional imagery, clear copy, visible credentials, and a layout that prioritizes clarity over cleverness. Trust is earned through consistency and transparency.'),
    ('Clean', 'Minimal visual noise. Every element should serve a purpose. If a design element doesn\'t contribute to understanding or action, remove it.'),
    ('Fast', 'Perceived performance matters as much as actual performance. Design for instant feedback, progressive loading, and smooth transitions.'),
]
story.append(kv_table(design_principles))

story.append(h2('10.2 Design Benchmarks'))
story.append(body(
    'The following companies represent the quality bar for Pankh\'s website design. The goal is not to copy '
    'these websites but to match their level of craft, attention to detail, and overall experience quality. '
    'Each benchmark excels in specific areas that are relevant to Pankh\'s positioning.'
))
benchmarks = [
    ('Stripe', 'Industry-leading developer experience design. Clean typography, intuitive navigation, and seamless interactive elements that make complex technology feel simple.'),
    ('Vercel', 'Modern dark-mode aesthetic with bold typography and smooth transitions. Excellent use of animation and micro-interactions without sacrificing performance.'),
    ('Linear', 'Best-in-class product design with restrained elegance. Perfect typography, subtle animations, and a cohesive design system that feels premium without being flashy.'),
    ('Palantir', 'Enterprise-grade seriousness. The design communicates capability and trustworthiness without being flashy, which is essential for Pankh\'s financial institution audience.'),
    ('Ramp', 'FinTech design excellence. Balances modern aesthetics with the credibility required for financial services, with clear information hierarchy and conversion-focused layouts.'),
]
story.append(kv_table(benchmarks))

story.append(h2('10.3 Anti-Patterns'))
story.append(body(
    'The following design approaches are explicitly prohibited. They represent common mistakes that would '
    'undermine Pankh\'s positioning and make the website look like every other generic agency.'
))
antipatterns = [
    'Generic agency website templates or themes — the design must be custom and distinctive',
    'Stock photos of people pointing at laptops or celebrating in meetings',
    'Overly playful or casual design language that undermines the enterprise positioning',
    'Excessive use of gradients, shadows, or decorative elements that add visual noise',
    'Slow, heavy animations that prioritize visual flair over usability',
    'Generic icon sets without a cohesive visual system',
    'Copy that could belong to any software agency — every word should be specific to Pankh',
]
for a in antipatterns:
    story.append(bullet(a))

story.append(h2('10.4 Implementation Notes'))
story.append(body(
    'The website should be designed and built by a team acting with the combined perspective of a product '
    'designer, UX expert, CRO expert, branding expert, senior engineer, and SaaS growth expert. This means '
    'every design decision should consider multiple dimensions: visual appeal, user experience, conversion '
    'optimization, brand consistency, technical feasibility, and growth metrics.'
))
story.append(spacer(4))
story.append(body(
    'Additional sections, interactions, trust signals, lead-generation mechanisms, and modern UX patterns '
    'should be added wherever they improve user experience, credibility, or conversion rates. The specification '
    'above provides the minimum viable structure; the final product should exceed it.'
))
story.append(spacer(4))
story.append(body(
    'The ultimate test: the final website should make visitors think, "This team can genuinely build and scale '
    'serious technology products." The website should establish Pankh as a company capable of building the next '
    'generation of software, AI systems, financial platforms, and digital businesses.'
))

# ── Build ───────────────────────────────────────────────────────────
doc.multiBuild(story, onLaterPages=header_footer, onFirstPage=header_footer)

print(f'Body PDF generated: {BODY_PDF}')
