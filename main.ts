// Donut Duel entry — writes one donut recipe to /output/entry.txt.
// The recipe text is authored in this session; the program only writes it.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Brown-Butter Maple Brioche Donuts

DOUGH (makes 12): 500 g bread flour, 180 ml warm whole milk (38C), 7 g instant yeast, 60 g caster sugar, 8 g fine salt, 2 large eggs (room temp), 60 g unsalted butter (softened), 1 tsp vanilla extract, 1 L neutral oil for frying.

METHOD: 1. Whisk milk, yeast and 1 tbsp of the sugar; rest 5 min until foamy. 2. Mix flour, remaining sugar and salt; add yeast mix, eggs and vanilla; knead 8 min until smooth. 3. Knead in butter a knob at a time, 5 min more, until glossy and elastic. 4. Cover; prove 1 hour in a warm place until doubled. 5. Roll to 1.5 cm thick; cut 12 rings (8 cm cutter, 3 cm hole); rest on floured trays 30 min until puffy. 6. Fry in oil at 175C, 60-90 seconds per side, until deep golden. Drain 2 min on a rack.

GLAZE: Melt 40 g butter until nutty brown (2 min); whisk in 60 ml maple syrup, 120 g icing sugar and a pinch of salt until smooth. Dip warm donuts; set 10 min. Crisp outside, cloud-soft inside, with a toasty maple finish.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${RECIPE.length} chars to ${outPath}`);
