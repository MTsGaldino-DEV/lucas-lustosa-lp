// Gera versões otimizadas em /public a partir de ./image (originais intocados).
// next/image cuida dos tamanhos responsivos e de servir AVIF/WebP; aqui só reduzimos o master.
// Uso: node scripts/optimize-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const HERO = "image/Attorney_standing_with_arms_crossed_b1310275_2K.jpg";
const HALL = "image/Dark_grand_hall_with_light_ed720539_2K.jpg";
const out = "public/images";
await mkdir(out, { recursive: true });

for (const { src, name, width } of [
  { src: HERO, name: "lucas-lustosa-hero", width: 1400 },
  { src: HALL, name: "salao", width: 2400 },
]) {
  const img = sharp(src).resize({ width, withoutEnlargement: true });
  await img.clone().webp({ quality: 80 }).toFile(`${out}/${name}.webp`);
  await img.clone().avif({ quality: 55 }).toFile(`${out}/${name}.avif`);
}

// Sobre: recorte 4:5 (1380x1725 do original 2400x1792) centrado no Lucas, deixando de fora o livro aberto da mesa.
const SEATED = "image/Attorney_seated_at_desk_380541de_2K.jpg";
const seated = sharp(SEATED).extract({ left: 1020, top: 0, width: 1380, height: 1725 }).resize({ width: 1000 });
await seated.clone().webp({ quality: 80 }).toFile(`${out}/lucas-lustosa-sobre.webp`);
await seated.clone().avif({ quality: 55 }).toFile(`${out}/lucas-lustosa-sobre.avif`);

// Open Graph 1200x630: salão ao fundo, foto fundida por gradiente à direita, título à esquerda.
const W = 1200, H = 630, FW = 500;
const hall = await sharp(HALL).resize(W, H, { fit: "cover" }).modulate({ brightness: 0.55 }).toBuffer();

const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${FW}" height="${H}">
  <defs>
    <linearGradient id="h" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.4" stop-color="#fff"/></linearGradient>
    <linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0.65" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="m"><rect width="100%" height="100%" fill="url(#v)"/></mask>
  </defs>
  <rect width="100%" height="100%" fill="url(#h)" mask="url(#m)"/>
</svg>`);
const face = await sharp(HERO)
  .resize(FW, H, { fit: "cover", position: "top" })
  .ensureAlpha()
  .composite([{ input: fade, blend: "dest-in" }])
  .png()
  .toBuffer();

const title = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <text x="72" y="290" font-family="Georgia, serif" font-size="78" fill="#f5f2ec">Lucas Lustosa</text>
  <rect x="74" y="330" width="80" height="2" fill="#b8894a"/>
  <text x="72" y="382" font-family="Arial, sans-serif" font-size="24" letter-spacing="6" fill="#d9c4a0">ADVOGADO CRIMINALISTA</text>
  <text x="72" y="430" font-family="Arial, sans-serif" font-size="21" fill="#a8a39a">Governador Valadares/MG · atendimento online em todo o Brasil</text>
</svg>`);

await sharp(hall)
  .composite([{ input: face, left: W - FW, top: 0 }, { input: title, left: 0, top: 0 }])
  .jpeg({ quality: 82 })
  .toFile("public/og-image.jpg");

console.log("Imagens otimizadas em public/images e public/og-image.jpg");
