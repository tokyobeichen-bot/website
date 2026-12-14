#!/usr/bin/env python3
"""生成 1200x630 的 Open Graph 分享图，配色与站点一致。"""
import os
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
PAPER = (252, 251, 248)
INK = (23, 23, 26)
BODY = (44, 44, 48)
MUTED = (107, 106, 102)
ACCENT = (138, 51, 36)
RULE = (227, 222, 212)

FONT_DIRS = [
    "/System/Library/Fonts/Supplemental",
    "/System/Library/Fonts",
    "/Library/Fonts",
]


def find_font(names):
    for d in FONT_DIRS:
        for n in names:
            p = os.path.join(d, n)
            if os.path.exists(p):
                return p
    return None


serif = find_font([
    "Georgia.ttf", "Georgia Bold.ttf", "Times New Roman.ttf",
    "Songti.ttc", "Arial Unicode.ttf",
])
sans = find_font([
    "Helvetica.ttc", "Arial.ttf", "Arial Unicode.ttf",
])
sans_bold = find_font([
    "Helvetica.ttc", "Arial Bold.ttf", "Arial Unicode.ttf",
])
cn = find_font(["Songti.ttc", "STHeiti Medium.ttc", "Arial Unicode.ttf"])


def font(path, size, index=0):
    if path and path.endswith(".ttc"):
        return ImageFont.truetype(path, size, index=index)
    return ImageFont.truetype(path, size)


img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)

# 左侧赭红竖线（站点强调色）
d.rectangle([90, 120, 97, 510], fill=ACCENT)

X = 140

# 姓名
d.text((X, 150), "Michael Beichen Huang", font=font(serif, 62), fill=INK)

# 中文名
d.text((X, 236), "黄北辰", font=font(cn, 34), fill=MUTED)

# 职称与单位
d.text(
    (X, 300),
    "Assistant Research Fellow",
    font=font(sans, 24),
    fill=BODY,
)
d.text(
    (X, 336),
    "College of Public Finance and Investment",
    font=font(sans, 24),
    fill=BODY,
)
d.text(
    (X, 372),
    "Shanghai University of Finance and Economics",
    font=font(sans, 24),
    fill=BODY,
)

# 分隔线
d.line([X, 440, W - 90, 440], fill=RULE, width=1)

# 研究领域
d.text(
    (X, 462),
    "Bankruptcy  ·  Judicial Efficiency  ·  Law and Finance",
    font=font(sans, 22),
    fill=MUTED,
)

# 域名
d.text(
    (X, 545),
    "michaelbeichenhuang.pages.dev",
    font=font(sans, 20),
    fill=ACCENT,
)

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "og.png")
img.save(out, "PNG", optimize=True)
print("saved", out, f"{W}x{H}")
