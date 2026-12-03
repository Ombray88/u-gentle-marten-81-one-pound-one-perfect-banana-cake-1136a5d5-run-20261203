import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function main() {
  const paragraphs = [
    "ONE-POUND BANANA CAKE — 1 lb (454 g) each: plain flour, butter, sugar, eggs (about 8), very ripe bananas.",
    "Heat oven to 175°C / 350°F. Grease and line a 23x13 cm loaf tin.",
    "Cream 454 g butter with 454 g sugar until pale, about 4 minutes. Beat in 454 g eggs one by one, plus 2 tsp vanilla. Fold in 454 g flour, 2 tsp baking powder, 1 tsp bicarbonate of soda and 1/2 tsp salt in two goes, then fold in 454 g mashed bananas.",
    "Bake 60-70 minutes until a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then on a rack.",
    "Variations: (1) fold in walnuts and dark-chocolate chunks; (2) swirl cinnamon sugar through the middle for a spiced ribbon.",
    "Tips: moist crumb — use black-ripe bananas and stop mixing the moment the flour disappears; even rise — everything at room temperature, oven fully preheated, do not open the door for the first 30 minutes; banana flavour — the blacker the banana the stronger the flavour, and a pinch of salt lifts it."
  ];

  const entryText = paragraphs.join('\n');

  if (entryText.length < 1 || entryText.length > 1000) {
    throw new Error(`Entry text length ${entryText.length} is out of bounds (1-1000)`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await mkdir(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  await writeFile(outputPath, entryText, 'utf8');

  console.log(entryText.length);
}

await main();
