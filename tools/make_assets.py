#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (PIL): ventiladores gigantes de
captura direta diante da floresta, pás girando no GIF."""
import math, os
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W, H = 960, 600

def fonte(tam, negrito=False):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito
              else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p):
            return ImageFont.truetype(p, tam)
    return ImageFont.load_default()

def ventilador(d, cx, cy, r, ang):
    d.ellipse([cx-r, cy-r, cx+r, cy+r], fill=(255,255,255), outline=(69,90,100), width=12)
    for k in range(3):
        a = math.radians(ang + k*120)
        px, py = cx + r*0.82*math.cos(a), cy + r*0.82*math.sin(a)
        d.line([cx, cy, px, py], fill=(120,144,156), width=22)
        d.ellipse([px-17, py-17, px+17, py+17], fill=(120,144,156))
    d.ellipse([cx-15, cy-15, cx+15, cy+15], fill=(55,71,79))
    d.rectangle([cx-8, cy+r-4, cx+8, cy+r+72], fill=(84,110,122))

def quadro(ang, texto_liquido):
    img = Image.new("RGB", (W, H), (207, 232, 247))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 430, W, H], fill=(156, 193, 132))
    for i in range(14):  # floresta ao fundo
        x = 18 + i*70
        d.polygon([(x, 470), (x+30, 372), (x+60, 470)], fill=(46, 93, 51))
        d.rectangle([x+24, 466, x+36, 492], fill=(93, 64, 55))
    for cx, r, fase in [(240, 105, 0), (480, 125, 40), (720, 105, 80)]:
        ventilador(d, cx, 268, r, ang + fase)
    d.rectangle([0, 0, W, 86], fill=(253, 253, 246))
    d.text((28, 14), "ARA 981 — Captura de Carbono", font=fonte(34, True), fill=(33, 48, 31))
    d.text((28, 54), "SIMULAÇÃO rotulada · plantas fictícias · líquido depois de energia e vazamento",
           font=fonte(19), fill=(90, 107, 87))
    d.rounded_rectangle([250, 508, 710, 566], 12, fill=(46, 125, 79))
    d.text((480, 522), texto_liquido, font=fonte(26, True), fill=(255,255,255), anchor="ma")
    return img

def main():
    os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
    quadro(20, "LÍQUIDO 36.587,02 t/ano (simulado)").save(os.path.join(RAIZ, "assets", "print.png"))
    quadros = [quadro(a, f"sugando CO2 do ar… {a*3}°") for a in range(0, 120, 15)]
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif")

if __name__ == "__main__":
    main()
