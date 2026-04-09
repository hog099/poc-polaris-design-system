import fs from "fs";
import path from "path";
import { icons } from "../src/icons";

const OUTPUT_DIR = path.resolve(__dirname, "../src/generated");

function toPascalCase(str: string): string {
  return str
    .split(/[-_]/)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

function generateIconComponent(name: string): string {
  const componentName = `${toPascalCase(name)}Icon`;
  const def = icons[name];
  const viewBox = def.viewBox ?? "0 0 24 24";

  const pathElements = def.paths
    .map((p) => {
      const fill = p.fill ?? "none";
      const stroke = p.stroke !== undefined ? `stroke="${p.stroke}"` : "";
      return `    <path d="${p.d}" fill="${fill}" ${stroke} />`.trimEnd();
    })
    .join("\n");

  return `import React from "react";
import type { SVGProps } from "react";

export const ${componentName} = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="${viewBox}"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    width="1em"
    height="1em"
    {...props}
  >
${pathElements}
  </svg>
);

${componentName}.displayName = "${componentName}";
`;
}

function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const iconNames = Object.keys(icons);

  for (const name of iconNames) {
    const component = generateIconComponent(name);
    fs.writeFileSync(path.join(OUTPUT_DIR, `${toPascalCase(name)}Icon.tsx`), component);
    console.log(`✓ Generated ${toPascalCase(name)}Icon`);
  }

  // Barrel index
  const barrelContent = iconNames
    .map((name) => `export { ${toPascalCase(name)}Icon } from "./${toPascalCase(name)}Icon";`)
    .join("\n");
  fs.writeFileSync(path.join(OUTPUT_DIR, "index.ts"), barrelContent + "\n");

  // ICON_NAMES constant
  const namesContent = `export const ICON_NAMES = ${JSON.stringify(iconNames, null, 2)} as const;\nexport type IconName = typeof ICON_NAMES[number];\n`;
  fs.writeFileSync(path.join(OUTPUT_DIR, "iconNames.ts"), namesContent);

  console.log(`\n✓ Generated ${iconNames.length} icons`);
}

main();
