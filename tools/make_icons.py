"""Генерирует PNG-иконки PWA (512 и 192) из примитивов PIL — плюшевая морда на коралловом фоне."""
from pathlib import Path

from PIL import Image, ImageDraw

S = 2048  # суперсэмплинг для гладких краёв
K = S / 512


def k(v: float) -> float:
    return v * K


def rotated_ellipse(base: Image.Image, box, fill, angle: float) -> None:
    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(layer).ellipse(box, fill=fill)
    base.alpha_composite(layer.rotate(angle, resample=Image.BICUBIC))


img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

d.rounded_rectangle([0, 0, S - 1, S - 1], radius=k(112), fill=(255, 107, 87, 255))

ear = (169, 113, 75, 255)
rotated_ellipse(img, [k(62), k(89), k(174), k(281)], ear, 18)
rotated_ellipse(img, [k(338), k(89), k(450), k(281)], ear, -18)

head = (255, 241, 221, 255)
d.ellipse([k(84), k(113), k(428), k(457)], fill=head)
d.ellipse([k(170), k(290), k(342), k(414)], fill=(255, 255, 255, 255))

plum = (70, 50, 91, 255)
d.ellipse([k(176), k(226), k(220), k(270)], fill=plum)
d.ellipse([k(292), k(226), k(336), k(270)], fill=plum)
d.ellipse([k(190), k(232), k(204), k(246)], fill=(255, 255, 255, 255))
d.ellipse([k(306), k(232), k(320), k(246)], fill=(255, 255, 255, 255))

d.ellipse([k(229), k(303), k(283), k(341)], fill=plum)
d.arc([k(232), k(334), k(280), k(378)], start=20, end=160, fill=plum, width=int(k(9)))

blush = (255, 179, 160, 166)
d.ellipse([k(126), k(284), k(174), k(332)], fill=blush)
d.ellipse([k(338), k(284), k(386), k(332)], fill=blush)

out = Path(__file__).resolve().parent.parent / "icons"
img.save(out / "icon-512.png")
img.resize((192, 192), Image.LANCZOS).save(out / "icon-192.png")
print("ok:", out / "icon-512.png", out / "icon-192.png")
