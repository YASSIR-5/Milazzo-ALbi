# Photographies et séquences de préparation

Les trois photos de l’offre d’ouverture viennent de Pexels. La devanture provient de la photo fournie dans le dossier du projet. Les deux séquences sont des illustrations générées pour la démo.

[Pexels · Licence](https://www.pexels.com/license/)

| Fichier | Source |
| --- | --- |
| `pizza-four.webp` | [Amit Fulwaria](https://www.pexels.com/photo/top-view-of-a-pizza-margherita-20115306/) |
| `pizza-fond.webp` | [Irene Ästhetik](https://www.pexels.com/photo/delicious-cheese-pizza-on-white-plate-36039447/) |
| `pizza-creme.webp` | [Giona Mason](https://www.pexels.com/photo/top-view-of-pizza-19260786/) |

## Prises de vue chez Milazzo

- **Pizza**. Filmer la pâte, la sauce, le fromage, les olives, la cuisson et la découpe. Garder la pizza centrée et à la même échelle.
- **Crousty**. Filmer le bol, le riz, la pose du poulet, le versement des sauces et l’ajout des oignons frits. Garder le centre et l’échelle du bol fixes.
- Verrouiller le cadrage, l’exposition, la mise au point et la balance des blancs. Capturer les étapes avec la même lumière, y compris le résultat final.

Chaque planche WebP dans `assets/sequences/` contient neuf images de 448 × 448 pixels, rangées de gauche à droite et de haut en bas. Le fichier `-final.webp` est extrait de la neuvième image. Les repères dans `motion.js` définissent le défilement.

## Consignes de génération

Les planches ont été générées avec le générateur d’images intégré. Les consignes complètes figurent ci-dessous.

**Pizza**

> Generate a production CONTACT SHEET of nine consecutive stop-motion keyframes for ONE cheese-and-black-olive pizza being assembled, then served. Exactly 3 columns by 3 rows, perfectly regular equal square cells, one pizza in EACH cell, fixed food camera directly overhead at precisely 90 degrees. Transparent alpha background across the entire sheet, no grids, no letters, no page border. Each pizza center exactly at the corresponding tile center (x 1/6, 1/2, 5/6 and y 1/6, 1/2, 5/6). Diameter 76% of each tile, strictly unchanged throughout. Leave consistent clear padding around each tile. Show photographed ingredients and realistic culinary textures, no tabletop, no plates, no props, no hands. One single irregular hand-stretched dough circle with a subtle flattened spell at the bottom and a raised rim; preserve its contour, camera, scale, lighting (soft warm top-left) and same ingredient arrangements in subsequent frames. Treat it as nine photographs of the SAME actual object captured with a locked camera over time. 3x3 reading order is crucial. Row 1 left is plain round pale dough with a rim, middle has red tomato sauce only partially spiraled from the center, right has tomato sauce spread to just inside the rim. Row 2 left has the same sauce and some white shredded mozzarella scattered across the middle, middle has grated emmental added throughout the same mozz layer, right has the same cheese with exactly six whole black olives placed on the pizza in a clear irregular radial layout. Row 3 left is the same fully topped pizza baked, with melted cheese, golden blistered crust, red visible around the edge, those SAME black olives with the same positions. Row 3 middle is the same baked pizza with thin slice cuts, including one wedge at 3 o’clock. Row 3 right is that same baked pizza with only the wedge on its right eased 7% of the diameter outward, same toppings and same left part. All stages must be coherent and cumulative like an overhead culinary stop-motion. A square high-resolution image. No text, numbers, watermarks, unrelated herbs or meat.

**Riz Crousty**

> Generate a production CONTACT SHEET of nine consecutive stop-motion keyframes for ONE French riz crousty tandoori being assembled. Exactly 3 columns by 3 rows of perfectly regular equal square cells, one single round tan kraft takeaway bowl in EACH cell. Transparent alpha background across the entire sheet, no grid lines, no border, no labels. Each bowl center exactly at the corresponding tile center (x 1/6, 1/2, 5/6 and y 1/6, 1/2, 5/6). Bowl outside diameter 76% of each tile, strictly unchanged throughout. One fixed overhead food camera directly down at precisely 90 degrees, no camera movement. All nine frames are realistic top-down photos of the SAME unlabeled tan kraft bowl, with the same rim and the same soft warm top-left light. Same ingredient position where ingredients were already laid. Row 1 left empty tan bowl, middle a small bed of cooked white rice with some bowl bottom visible, right complete level bed of cooked white rice. Row 2 left two red-gold crispy tandoori chicken chunks added on the top-left portion of the white rice, middle three more real irregular bite-sized tandoori chicken pieces join without moving the first two, right two more pieces join for seven in all, rice still visible around every piece. Row 3 left a first thin ribbon of real ivory creamy sauce drizzled across those seven pieces, middle second thin ribbon of creamy sauce added while preserving the first, right same rice, same seven chicken pieces and sauce with a modest sprinkling of golden crispy fried onion flakes added, the finished Crousty. No herbs, salad, chopsticks, side dishes, spoons, hands, stylized drawing or text. All stages coherent and cumulative, so that the last image looks like the same recipe completed. High-resolution square canvas, professional editorial food photography, transparent throughout the gaps.
