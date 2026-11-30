// アイコンの SVG を Figma から取り込み、<Icon> が使う一覧（icons.generated.ts）を作る。
// svg/arrow-right.svg は Icons セクションになく、Figma の Button の矢印（Font Awesome の文字）を SVG で書き出して手で置いた。
//
//   node scripts/icons.mjs import <dir>  Figma の Icons セクションから書き出した SVG（<名前>.svg）を整えて svg/ に置き、一覧を作り直す
//   node scripts/icons.mjs               svg/ から一覧だけを作り直す
//
// Figma の書き出しにはセクションの背景（24px の四角形と枠）と入れ子のグループが入るので、取り除く。
// 単色（#ECECEC か #CDCDCD）のアイコンは塗りを currentColor にし、文字色で色を変えられるようにする。
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const iconDir = new URL("../src/shared/ui/icon/", import.meta.url).pathname;
const svgDir = join(iconDir, "svg");

function clean(name, raw) {
  let body = raw
    .replace(/^<svg[^>]*>\n?/, "")
    .replace(/<\/svg>\s*$/, "")
    // セクションの背景
    .replace(/<rect width="24" height="24" fill="#1E1E1E"\/>\n?/, "")
    .replace(/<path d="[^"]*" fill="#444444"\/>\n?/, "")
    .replace(/<path d="[^"]*" fill="white" fill-opacity="0.1"\/>\n?/, "");

  // id だけを持つ入れ子のグループ（セクション、フレーム）を外す。閉じタグは外側のものから順に末尾にある
  const wrappers = body.match(/<g id="[^"]*">\n?/g) ?? [];
  body = body.replace(/<g id="[^"]*">\n?/g, "");
  for (let i = 0; i < wrappers.length; i++) {
    const at = body.lastIndexOf("</g>", body.includes("<defs>") ? body.indexOf("<defs>") : body.length);
    body = body.slice(0, at) + body.slice(at + "</g>".length);
  }

  // defs の id（グラデーション、クリップ）は、同じページに複数のアイコンを置いても重ならないよう名前を付ける
  const refs = new Set([...body.matchAll(/url\(#([^)]+)\)/g)].map((m) => m[1]));
  body = body.replace(/ id="([^"]*)"/g, (all, id) => (refs.has(id) ? ` id="${name}-${id}"` : ""));
  body = body.replace(/url\(#([^)]+)\)/g, (all, id) => `url(#${name}-${id})`);

  if (refs.size === 0) body = body.replace(/fill="#(ECECEC|CDCDCD)"/gi, 'fill="currentColor"');
  return body.replace(/\n+/g, "").trim();
}

function generate() {
  const files = readdirSync(svgDir).filter((f) => f.endsWith(".svg")).sort();
  const entries = files.map((f) => {
    const body = readFileSync(join(svgDir, f), "utf8")
      .replace(/^<svg[^>]*>/, "")
      .replace(/<\/svg>\s*$/, "")
      .trim();
    return `  ${JSON.stringify(basename(f, ".svg"))}: ${JSON.stringify(body)},`;
  });
  writeFileSync(
    join(iconDir, "icons.generated.ts"),
    `// scripts/icons.mjs が svg/ から生成する。手で編集しない\n// Figma のアイコンの多くは Font Awesome Free の図形（https://fontawesome.com 、CC BY 4.0）\n\nexport const iconMarkup = {\n${entries.join("\n")}\n} as const;\n\nexport type IconName = keyof typeof iconMarkup;\n`,
  );
  console.log(`${files.length} 個のアイコンから icons.generated.ts を作りました`);
}

const [command, dir] = process.argv.slice(2);
if (command === "import") {
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".svg"))) {
    const name = basename(f, ".svg");
    const body = clean(name, readFileSync(join(dir, f), "utf8"));
    writeFileSync(join(svgDir, f), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">${body}</svg>\n`);
  }
}
generate();
