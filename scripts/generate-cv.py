#!/usr/bin/env python3
"""Generate the English and Vietnamese one-page ATS-friendly CVs."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "public" / "cv"

FONT_REGULAR = "/System/Library/Fonts/Supplemental/Arial.ttf"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_ITALIC = "/System/Library/Fonts/Supplemental/Arial Italic.ttf"

PAGE_WIDTH, PAGE_HEIGHT = A4
MARGIN_X = 42
TOP_MARGIN = 38
BOTTOM_MARGIN = 32

INK = HexColor("#17211D")
MUTED = HexColor("#55645D")
ACCENT = HexColor("#145A43")
RULE = HexColor("#C9D7D0")

EMAIL = "minhlong.work@gmail.com"
PORTFOLIO = "https://minhlong-ai-operations-portfolio.vercel.app"
LINKEDIN = "https://www.linkedin.com/in/le-minh-long-920849235/"
GITHUB = "https://github.com/minhlongwork-ai"


@dataclass(frozen=True)
class Project:
    name: str
    category: str
    description: str
    tools: str
    case_url: str
    links: tuple[tuple[str, str], ...]


@dataclass(frozen=True)
class Experience:
    organization: str
    role: str
    dates: str


@dataclass(frozen=True)
class CVContent:
    locale: str
    summary_title: str
    summary: str
    capabilities_title: str
    capabilities: tuple[str, ...]
    projects_title: str
    projects: tuple[Project, ...]
    experience_title: str
    experience: tuple[Experience, ...]
    education_title: str
    degree: str
    location: str
    link_labels: tuple[str, str, str, str]


CONTENT: tuple[CVContent, ...] = (
    CVContent(
        locale="en",
        summary_title="PROFILE",
        summary=(
            "I turn operational problems into practical AI products, automation workflows, "
            "and reliable full-stack systems. My background spans engineering education, "
            "people operations, education production, and manufacturing. I work across product "
            "discovery, workflow design, implementation, and validation, and I am open to AI "
            "Automation, AI Solutions, AI Business Analyst, and AI Product Engineer roles."
        ),
        capabilities_title="CAPABILITIES",
        capabilities=(
            "Applied AI workflows",
            "Process and business analysis",
            "Product definition",
            "Full-stack product engineering",
            "Automation and integration",
            "Testing and validation",
        ),
        projects_title="SELECTED PROJECTS",
        projects=(
            Project(
                name="AI Content Generator",
                category="Applied AI product",
                description=(
                    "Defined and built a React/FastAPI workflow that turns a brief into structured "
                    "drafts, quality checks, and audio-ready output."
                ),
                tools="React, FastAPI, TypeScript, Python, OpenRouter, PostgreSQL",
                case_url=f"{PORTFOLIO}/en/work/ai-content-generator",
                links=(
                    ("Live", "https://ai-content-generator-puce.vercel.app/"),
                    ("Source", "https://github.com/minhlongwork-ai/ai-content-generator"),
                ),
            ),
            Project(
                name="Manufacturing Resource Audit (EcoLedger)",
                category="Operations data product",
                description=(
                    "Designed an anonymized workflow for reporting periods, submissions, "
                    "validation, review, and audit history using synthetic public data."
                ),
                tools="Workflow design, data validation, Playwright",
                case_url=f"{PORTFOLIO}/en/work/manufacturing-resource-audit",
                links=(("Live", "https://ecoledger-kpi-monthly.vercel.app/"),),
            ),
            Project(
                name="Tutor Operations Product",
                category="Full-stack operations product",
                description=(
                    "Built a Next.js/Supabase PWA for tutors to manage students, schedules, "
                    "progress, materials, submissions, tuition, and ICS calendar export."
                ),
                tools="Next.js, TypeScript, Supabase, PostgreSQL, row-level security, ICS",
                case_url=f"{PORTFOLIO}/en/work/student-helper",
                links=(("Guest demo", "https://student-helper-ochre.vercel.app/demo"),),
            ),
            Project(
                name="Gesture-driven 3D Experience",
                category="Computer vision experiment",
                description=(
                    "Integrated MediaPipe GestureRecognizer and Three.js to map browser camera "
                    "gestures to real-time scene actions."
                ),
                tools="MediaPipe, Three.js, JavaScript, WebGL, browser APIs",
                case_url=f"{PORTFOLIO}/en/work/gesture-driven-experience",
                links=(
                    ("Live", "https://gesture-driven-3d-experience.vercel.app/"),
                    ("Source", "https://github.com/minhlongwork-ai/gesture-driven-3d-experience"),
                ),
            ),
        ),
        experience_title="EXPERIENCE",
        experience=(
            Experience("Toyota Motor Vietnam", "Intern", "May 2026 - Present"),
            Experience("LIAM Education system", "Operational Specialist", "May 2025 - Apr 2026"),
            Experience("LIAM English (LIAM Education system)", "Production Specialist", "May 2025 - Mar 2026"),
            Experience("TIF Institute", "Human Resources Manager", "Apr 2024 - Mar 2025"),
        ),
        education_title="EDUCATION",
        degree="Environmental Engineering Technology, 2021 - 2025",
        location="Hanoi, Vietnam",
        link_labels=(EMAIL, "Portfolio", "LinkedIn", "GitHub"),
    ),
    CVContent(
        locale="vi",
        summary_title="GIỚI THIỆU",
        summary=(
            "Tôi biến các vấn đề vận hành thành sản phẩm AI ứng dụng, quy trình tự động hóa và "
            "hệ thống full-stack đáng tin cậy. Nền tảng của tôi trải rộng từ đào tạo kỹ thuật, "
            "vận hành nhân sự, sản xuất giáo dục đến môi trường sản xuất. Tôi làm việc xuyên suốt "
            "khảo sát sản phẩm, thiết kế quy trình, triển khai và kiểm chứng; đồng thời sẵn sàng cho "
            "các vị trí AI Automation, AI Solutions, AI Business Analyst và AI Product Engineer."
        ),
        capabilities_title="NĂNG LỰC",
        capabilities=(
            "Quy trình AI ứng dụng",
            "Phân tích quy trình và nghiệp vụ",
            "Định nghĩa sản phẩm",
            "Phát triển sản phẩm full-stack",
            "Tự động hóa và tích hợp",
            "Kiểm thử và xác thực",
        ),
        projects_title="DỰ ÁN TIÊU BIỂU",
        projects=(
            Project(
                name="AI Content Generator",
                category="Sản phẩm AI ứng dụng",
                description=(
                    "Xác định và xây dựng quy trình React/FastAPI biến bản mô tả thành bản nháp "
                    "có cấu trúc, bước kiểm tra chất lượng và đầu ra sẵn sàng cho âm thanh."
                ),
                tools="React, FastAPI, TypeScript, Python, OpenRouter, PostgreSQL",
                case_url=f"{PORTFOLIO}/vi/work/ai-content-generator",
                links=(
                    ("Bản thử", "https://ai-content-generator-puce.vercel.app/"),
                    ("Mã nguồn", "https://github.com/minhlongwork-ai/ai-content-generator"),
                ),
            ),
            Project(
                name="Kiểm kê nguồn lực sản xuất (EcoLedger)",
                category="Sản phẩm dữ liệu vận hành",
                description=(
                    "Thiết kế quy trình đã ẩn danh cho kỳ báo cáo, lần nộp, xác thực, rà soát và "
                    "lịch sử kiểm tra bằng dữ liệu công khai tổng hợp."
                ),
                tools="Thiết kế quy trình, xác thực dữ liệu, Playwright",
                case_url=f"{PORTFOLIO}/vi/work/manufacturing-resource-audit",
                links=(("Bản thử", "https://ecoledger-kpi-monthly.vercel.app/"),),
            ),
            Project(
                name="Sản phẩm vận hành gia sư",
                category="Sản phẩm vận hành full-stack",
                description=(
                    "Xây dựng PWA Next.js/Supabase để gia sư quản lý học viên, lịch dạy, tiến độ, "
                    "học liệu, bài nộp, học phí và xuất lịch ICS."
                ),
                tools="Next.js, TypeScript, Supabase, PostgreSQL, bảo mật theo từng hàng, ICS",
                case_url=f"{PORTFOLIO}/vi/work/student-helper",
                links=(("Demo khách", "https://student-helper-ochre.vercel.app/demo"),),
            ),
            Project(
                name="Trải nghiệm 3D điều khiển bằng cử chỉ",
                category="Thử nghiệm thị giác máy tính",
                description=(
                    "Tích hợp MediaPipe GestureRecognizer và Three.js để ánh xạ cử chỉ qua camera "
                    "trình duyệt thành hành động thời gian thực trong không gian 3D."
                ),
                tools="MediaPipe, Three.js, JavaScript, WebGL, API trình duyệt",
                case_url=f"{PORTFOLIO}/vi/work/gesture-driven-experience",
                links=(
                    ("Bản thử", "https://gesture-driven-3d-experience.vercel.app/"),
                    ("Mã nguồn", "https://github.com/minhlongwork-ai/gesture-driven-3d-experience"),
                ),
            ),
        ),
        experience_title="KINH NGHIỆM",
        experience=(
            Experience("Toyota Motor Vietnam", "Thực tập sinh", "05/2026 - Hiện tại"),
            Experience("Hệ thống LIAM Education", "Chuyên viên Vận hành", "05/2025 - 04/2026"),
            Experience("LIAM English (hệ thống LIAM Education)", "Chuyên viên Sản xuất", "05/2025 - 03/2026"),
            Experience("TIF Institute", "Quản lý Nhân sự", "04/2024 - 03/2025"),
        ),
        education_title="HỌC VẤN",
        degree="Công nghệ Kỹ thuật Môi trường, 2021 - 2025",
        location="Hà Nội, Việt Nam",
        link_labels=(EMAIL, "Portfolio", "LinkedIn", "GitHub"),
    ),
)


def register_fonts() -> None:
    pdfmetrics.registerFont(TTFont("CVArial", FONT_REGULAR))
    pdfmetrics.registerFont(TTFont("CVArial-Bold", FONT_BOLD))
    pdfmetrics.registerFont(TTFont("CVArial-Italic", FONT_ITALIC))


def wrap_text(text: str, font: str, size: float, width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if pdfmetrics.stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


class CVRenderer:
    def __init__(self, path: Path, content: CVContent) -> None:
        self.content = content
        self.canvas = canvas.Canvas(str(path), pagesize=A4, pageCompression=1)
        self.canvas.setTitle(f"Le Minh Long - CV ({content.locale.upper()})")
        self.canvas.setAuthor("Le Minh Long")
        self.canvas.setSubject("Applied AI & Operations Product Builder")
        self.y = PAGE_HEIGHT - TOP_MARGIN

    def draw_header(self) -> None:
        c = self.canvas
        c.setFillColor(INK)
        c.setFont("CVArial-Bold", 24)
        c.drawString(MARGIN_X, self.y, "LE MINH LONG")
        self.y -= 21

        c.setFillColor(ACCENT)
        c.setFont("CVArial-Bold", 11.2)
        c.drawString(MARGIN_X, self.y, "Applied AI & Operations Product Builder")
        self.y -= 17.5

        c.setFillColor(MUTED)
        c.setFont("CVArial", 8.55)
        labels = self.content.link_labels
        urls = (f"mailto:{EMAIL}", PORTFOLIO, LINKEDIN, GITHUB)
        x = MARGIN_X
        for index, (label, url) in enumerate(zip(labels, urls, strict=True)):
            if index:
                separator = "  |  "
                c.drawString(x, self.y, separator)
                x += pdfmetrics.stringWidth(separator, "CVArial", 8.55)
            width = pdfmetrics.stringWidth(label, "CVArial", 8.55)
            c.setFillColor(ACCENT)
            c.drawString(x, self.y, label)
            c.linkURL(url, (x, self.y - 2, x + width, self.y + 9), relative=0, thickness=0)
            x += width
        self.y -= 14.5
        c.setStrokeColor(RULE)
        c.setLineWidth(0.8)
        c.line(MARGIN_X, self.y, PAGE_WIDTH - MARGIN_X, self.y)
        self.y -= 15

    def section_heading(self, text: str) -> None:
        c = self.canvas
        c.setFillColor(ACCENT)
        c.setFont("CVArial-Bold", 9.2)
        c.drawString(MARGIN_X, self.y, text)
        heading_width = pdfmetrics.stringWidth(text, "CVArial-Bold", 9.2)
        c.setStrokeColor(RULE)
        c.setLineWidth(0.55)
        c.line(MARGIN_X + heading_width + 10, self.y + 3, PAGE_WIDTH - MARGIN_X, self.y + 3)
        self.y -= 15

    def paragraph(self, text: str, size: float = 9.0, leading: float = 12.2) -> None:
        c = self.canvas
        c.setFillColor(INK)
        c.setFont("CVArial", size)
        for line in wrap_text(text, "CVArial", size, PAGE_WIDTH - 2 * MARGIN_X):
            c.drawString(MARGIN_X, self.y, line)
            self.y -= leading

    def draw_capabilities(self) -> None:
        c = self.canvas
        left = self.content.capabilities[:3]
        right = self.content.capabilities[3:]
        col_width = (PAGE_WIDTH - 2 * MARGIN_X - 18) / 2
        for row, (left_text, right_text) in enumerate(zip(left, right, strict=True)):
            y = self.y - row * 13
            for x, text in ((MARGIN_X, left_text), (MARGIN_X + col_width + 18, right_text)):
                c.setFillColor(ACCENT)
                c.circle(x + 2.2, y + 2.4, 1.4, stroke=0, fill=1)
                c.setFillColor(INK)
                c.setFont("CVArial", 8.9)
                c.drawString(x + 9, y, text)
        self.y -= 39

    def draw_project(self, project: Project) -> None:
        c = self.canvas
        c.setFont("CVArial-Bold", 9.35)
        c.setFillColor(INK)
        c.drawString(MARGIN_X, self.y, project.name)
        title_width = pdfmetrics.stringWidth(project.name, "CVArial-Bold", 9.35)
        c.linkURL(
            project.case_url,
            (MARGIN_X, self.y - 2, MARGIN_X + title_width, self.y + 9),
            relative=0,
            thickness=0,
        )

        category_x = MARGIN_X + title_width + 7
        category = f"| {project.category}"
        c.setFillColor(MUTED)
        c.setFont("CVArial-Italic", 8.25)
        c.drawString(category_x, self.y, category)

        right = PAGE_WIDTH - MARGIN_X
        for label, url in reversed(project.links):
            width = pdfmetrics.stringWidth(label, "CVArial-Bold", 7.8)
            right -= width
            c.setFillColor(ACCENT)
            c.setFont("CVArial-Bold", 7.8)
            c.drawString(right, self.y, label)
            c.linkURL(url, (right, self.y - 2, right + width, self.y + 9), relative=0, thickness=0)
            right -= 12

        self.y -= 12.3
        self.paragraph(project.description, size=8.7, leading=11)
        c.setFillColor(MUTED)
        c.setFont("CVArial", 7.95)
        tools_prefix = "Tools: " if self.content.locale == "en" else "Công cụ: "
        c.drawString(MARGIN_X, self.y, f"{tools_prefix}{project.tools}")
        self.y -= 12
        self.y -= 4.5

    def draw_experience(self, item: Experience) -> None:
        c = self.canvas
        c.setFillColor(INK)
        c.setFont("CVArial-Bold", 8.85)
        c.drawString(MARGIN_X, self.y, item.organization)
        org_width = pdfmetrics.stringWidth(item.organization, "CVArial-Bold", 8.85)
        c.setFillColor(MUTED)
        c.setFont("CVArial", 8.55)
        c.drawString(MARGIN_X + org_width + 6, self.y, f"| {item.role}")
        c.setFillColor(INK)
        c.setFont("CVArial", 8.45)
        c.drawRightString(PAGE_WIDTH - MARGIN_X, self.y, item.dates)
        self.y -= 13

    def draw_education(self) -> None:
        c = self.canvas
        institution = "Hanoi University of Science and Technology (HUST)"
        c.setFillColor(INK)
        c.setFont("CVArial-Bold", 9.0)
        c.drawString(MARGIN_X, self.y, institution)
        c.setFillColor(MUTED)
        c.setFont("CVArial", 8.7)
        c.drawString(MARGIN_X, self.y - 11, self.content.degree)
        c.drawRightString(PAGE_WIDTH - MARGIN_X, self.y - 11, self.content.location)
        self.y -= 25

    def render(self) -> None:
        self.draw_header()

        self.section_heading(self.content.summary_title)
        self.paragraph(self.content.summary)
        self.y -= 10

        self.section_heading(self.content.capabilities_title)
        self.draw_capabilities()
        self.y -= 5

        self.section_heading(self.content.projects_title)
        for project in self.content.projects:
            self.draw_project(project)
        self.y -= 3

        self.section_heading(self.content.experience_title)
        for item in self.content.experience:
            self.draw_experience(item)
        self.y -= 5

        self.section_heading(self.content.education_title)
        self.draw_education()

        if self.y < BOTTOM_MARGIN:
            raise RuntimeError(
                f"{self.content.locale.upper()} CV overflowed the page: y={self.y:.1f}, "
                f"minimum={BOTTOM_MARGIN}"
            )

        self.canvas.setFillColor(MUTED)
        self.canvas.setFont("CVArial", 7.1)
        self.canvas.drawRightString(PAGE_WIDTH - MARGIN_X, 20, "minhlong.work@gmail.com")
        self.canvas.save()


def generate(contents: Iterable[CVContent] = CONTENT) -> None:
    register_fonts()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for content in contents:
        output_path = OUTPUT_DIR / f"le-minh-long-cv-{content.locale}.pdf"
        CVRenderer(output_path, content).render()
        print(output_path)


if __name__ == "__main__":
    generate()
