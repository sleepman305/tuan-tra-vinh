"""Vẽ bộ biểu tượng vật phẩm cho game Tuần tra vịnh bằng Google Flow (Nano Banana), cắt vuông 512 px.

Cách dùng: python ve_vat_pham.py [ma1 ma2 ...]   (không có mã = vẽ hết, bỏ qua tệp đã có)
Ra: public/vat-pham/<ma>.webp. Nhật ký: cong-cu/ve_vat_pham.log.
Vẽ bằng Flow theo lệnh HT 26/11/2026 (không dùng Codex để vẽ) — xem memory het-han-muc-anh-chuyen-flow.
"""
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.path.insert(0, "D:/SIRVAI/PROJECTS/video-explainer")
import ve_flow  # noqa: E402
from PIL import Image  # noqa: E402

GOC = Path(__file__).resolve().parent.parent
RA = GOC / "public" / "vat-pham"
TAM = GOC / "cong-cu" / "tam"
KIEU = ("Game item icon, single object perfectly centered and fully visible with generous empty space around it, "
        "stylized semi-realistic 3D render like a premium mobile game, glossy materials, crisp details, warm rim light, "
        "isolated on a plain flat very dark navy blue background (#0a1424), no text, no letters, no numbers, no frame, "
        "no border, no watermark. Object: ")
VAT = {
    "giap": "a thick riveted steel armor plate shield, blue-grey naval paint, scratched edges",
    "dong-co": "a powerful marine turbo diesel engine with chrome exhaust pipes and a glowing orange turbine",
    "banh-lai": "a polished brass and dark wood ship steering wheel with chrome hydraulic pistons",
    "hoa-luc": "an open crate of upgraded artillery shells glowing with orange energy",
    "than-tau": "a reinforced white steel ship hull section with heavy ribs and bright welding sparks",
    "sung-may": "a heavy naval deck machine gun on a pedestal mount, dark gunmetal with ammunition belt",
    "phao-nuoc": "a red and white ship water cannon nozzle shooting a powerful jet of water",
    "ten-lua": "a compact naval missile launcher pod with two white missiles with red tips",
    "sung-tieu-lien": "a modern compact submachine gun, matte black, tactical rail",
    "hop-dan": "an open olive green military ammunition box full of shiny brass bullets",
    "binh-chua-chay": "a shiny red fire extinguisher with black hose and chrome handle",
    "bo-sua-chua": "an orange metal toolbox with a big chrome wrench and a welding torch",
    "man-khoi": "a smoke grenade canister releasing a thick billowing white smoke cloud",
    "radar": "a modern naval radar dome and rotating antenna with a glowing green screen",
    "ban-tu-dong": "a naval automatic fire control unit: a compact gun turret with an electro-optical targeting sensor ball and a glowing red laser crosshair",
    "co-hai-tac": "a tattered black pirate flag on a short pole, white skull and crossed swords",
}


def lam(ma: str) -> str:
    """Vẽ một vật phẩm, cắt vùng vuông giữa ảnh 16:9, thu về 512x512 webp. Trả dòng kết quả để ghi nhật ký."""
    ra = RA / f"{ma}.webp"
    if ra.exists():
        return f"{ma}: đã có"
    TAM.mkdir(parents=True, exist_ok=True)
    tho = TAM / f"{ma}.png"
    kq = ve_flow.ve(KIEU + VAT[ma], "16:9", tho)
    if not kq.startswith("OK"):
        return f"{ma}: {kq}"
    im = Image.open(tho).convert("RGB")
    w, h = im.size
    c = min(w, h)
    im = im.crop(((w - c) // 2, (h - c) // 2, (w + c) // 2, (h + c) // 2)).resize((512, 512), Image.LANCZOS)
    RA.mkdir(parents=True, exist_ok=True)
    im.save(ra, quality=88)
    return f"{ma}: OK"


if __name__ == "__main__":
    ds = sys.argv[1:] or list(VAT)
    for ma in ds:
        dong = lam(ma)
        print(dong, flush=True)
        with open(GOC / "cong-cu" / "ve_vat_pham.log", "a", encoding="utf-8") as f:
            f.write(dong + "\n")
