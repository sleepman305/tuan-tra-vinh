/**
 * Nạp ảnh chất liệu do Google Flow vẽ (public/tex/<tên>.webp) cho tàu bè trong game.
 * HT yêu cầu 05/12/2026: "tìm nguyên mẫu rồi dùng Flow vẽ lại cho đẹp, cả các tàu bè và vật phẩm".
 * Ảnh: vai-buom (vải buồm nâu đỏ nhuộm củ nâu), go-than (ván gỗ thân thuyền), thep-gi (tôn vỏ tàu gỉ sét).
 */
import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const imgs = {};

/**
 * Nạp ảnh thành texture lặp (lặp kiểu soi gương để giấu đường nối), rồi gọi `xong(tex)` khi có ảnh.
 * Gán map trong `xong` thay vì gán ngay — texture chưa có ảnh sẽ vẽ ra màu đen.
 * @param {string} ten tên tệp không đuôi @param {number} rx số lần lặp ngang @param {number} ry số lần lặp dọc
 * @param {(t: THREE.Texture) => void} xong
 */
export function texAI(ten, rx, ry, xong) {
  loader.load(`./tex/${ten}.webp`, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    xong(t);
  });
}

/** Ảnh gốc (Promise<HTMLImageElement>) để vẽ chồng lên canvas vỏ tàu. @param {string} ten */
export function imgAI(ten) {
  return (imgs[ten] ||= new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = `./tex/${ten}.webp`; }));
}
