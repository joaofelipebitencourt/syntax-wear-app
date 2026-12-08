import tenisBranco from "@/assets/images/tenis-branco.jpg";
import tenisCinza from "@/assets/images/tenis-cinza.jpg";
import tenisColorido from "@/assets/images/tenis-colorido.jpg";
import tenisFuturista from "@/assets/images/tenis-futurista.jpg";
import type { Category } from "../interfaces/category";

export const categories: Category[] = [
  { id: 1, name: "Casual", image: tenisBranco },
  { id: 2, name: "Esporte", image: tenisCinza },
  { id: 3, name: "Moderno", image: tenisColorido },
  { id: 4, name: "Futurista", image: tenisFuturista },
];
