// Midnight toast recipe entry: writes one original toast recipe to /output/entry.txt.
// Output gate: /output/entry.txt is written as UTF-8, non-blank, and within 1 to 600 characters.
// Determinism: the text is a fixed string literal; the program reads no input, uses no network, clock, or randomness, so every run produces the same file.
// Brief fit: the recipe starts from one slice of bread and uses at most four ordinary pantry ingredients: butter, honey, cinnamon, and salt.
// Quantities and order are stated step by step: melt, fry two minutes a side, dust, and serve hot.
// That short, ordered sequence keeps the recipe quick to make and easy for a beginner to follow.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE: string =
  "Midnight Burnt-Honey Toast: Take one thick slice of sourdough. Melt 1 tbsp salted butter with 1 tbsp honey in a pan over medium heat until it foams and smells like caramel. Lay the bread in and fry 2 minutes a side, until golden with crisp, sticky edges. Dust with 1/4 tsp cinnamon and a pinch of flaky salt. Eat hot, while the honey butter still drips.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
