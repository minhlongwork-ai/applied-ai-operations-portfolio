"""Generate deterministic portfolio icons and locale-specific social cards."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"

INK = "#18211d"
SOFT_INK = "#59635e"
CANVAS = "#f2f4f1"
SURFACE = "#ffffff"
LINE = "#ccd3ce"
ACCENT = "#0d6b53"
ACCENT_SOFT = "#d9e9e2"


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    names = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/SFNS.ttf",
        "/Library/Fonts/Arial Unicode.ttf",
    ]
    for name in names:
        path = Path(name)
        if path.exists():
            return ImageFont.truetype(str(path), size=size)
    raise FileNotFoundError("A Unicode-capable system font is required")


def cover(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    return ImageOps.fit(image.convert("RGB"), size, method=Image.Resampling.LANCZOS)


def rounded_image(image: Image.Image, size: tuple[int, int], radius: int) -> Image.Image:
    fitted = cover(image, size)
    mask = Image.new("L", size, 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle((0, 0, *size), radius=radius, fill=255)
    fitted.putalpha(mask)
    return fitted


def make_icon() -> None:
    icon = Image.new("RGBA", (1024, 1024), ACCENT)
    draw = ImageDraw.Draw(icon)
    draw.rounded_rectangle((68, 68, 956, 956), radius=212, outline="#7edbb9", width=18)
    draw.text((512, 508), "LM", anchor="mm", font=font(330, bold=True), fill="#f4fff9", stroke_width=0)
    draw.line((236, 740, 788, 740), fill="#7edbb9", width=18)

    icon.resize((180, 180), Image.Resampling.LANCZOS).save(APP / "apple-icon.png", optimize=True)
    icon.resize((64, 64), Image.Resampling.LANCZOS).save(
        APP / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
    )


def make_social_card(locale: str) -> None:
    card = Image.new("RGB", (1200, 630), CANVAS)
    draw = ImageDraw.Draw(card)
    draw.rectangle((0, 0, 20, 630), fill=ACCENT)
    draw.line((72, 82, 1128, 82), fill=LINE, width=2)
    draw.text((72, 47), "LE MINH LONG / PORTFOLIO", font=font(18, bold=True), fill=ACCENT)

    if locale == "en":
        title = "Applied AI &\nOperations\nProduct Builder"
        summary = "Practical AI products, automation workflows,\nand reliable full-stack systems."
        tag = "SELECTED WORK  /  EN"
    else:
        title = "Xây dựng sản phẩm\nAI & vận hành\nthực tiễn"
        summary = "Sản phẩm AI, quy trình tự động hóa\nvà hệ thống full-stack đáng tin cậy."
        tag = "DỰ ÁN CHỌN LỌC  /  VI"

    draw.multiline_text((72, 132), title, font=font(54, bold=True), fill=INK, spacing=2)
    draw.multiline_text((72, 394), summary, font=font(21), fill=SOFT_INK, spacing=8)
    draw.rounded_rectangle((72, 535, 300, 580), radius=22, fill=ACCENT_SOFT)
    draw.text((92, 548), tag, font=font(15, bold=True), fill=ACCENT)

    project_dir = PUBLIC / "images" / "projects"
    screenshots = [
        Image.open(project_dir / "ai-content-generator.png"),
        Image.open(project_dir / "manufacturing-resource-audit.png"),
        Image.open(project_dir / "gesture-driven-experience.png"),
    ]
    placements = [
        ((650, 118), (466, 258), 18),
        ((720, 397), (396, 174), 16),
        ((546, 326), (236, 164), 16),
    ]
    for screenshot, (position, size, radius) in zip(screenshots, placements, strict=True):
        x, y = position
        shadow = Image.new("RGBA", (size[0] + 20, size[1] + 20), (0, 0, 0, 0))
        shadow_draw = ImageDraw.Draw(shadow)
        shadow_draw.rounded_rectangle((10, 10, size[0] + 10, size[1] + 10), radius=radius, fill=(24, 33, 29, 42))
        card.paste(shadow, (x - 10, y - 2), shadow)
        prepared = rounded_image(screenshot, size, radius)
        card.paste(prepared, (x, y), prepared)

    output = PUBLIC / "images" / "social"
    output.mkdir(parents=True, exist_ok=True)
    card.save(output / f"open-graph-{locale}.jpg", quality=88, optimize=True, progressive=True)


if __name__ == "__main__":
    make_icon()
    make_social_card("en")
    make_social_card("vi")
