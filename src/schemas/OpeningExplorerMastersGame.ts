import * as z from "minizod";

import { GameColor } from "./GameColor";
import { OpeningExplorerGamePlayer } from "./OpeningExplorerGamePlayer";

const OpeningExplorerMastersGame = z.object({
  id: z.string(),
  url: z.string(),
  winner: z.union([GameColor, z.null()]),
  white: OpeningExplorerGamePlayer,
  black: OpeningExplorerGamePlayer,
  year: z.int(),
  month: z.nullable(z.string()),
  event: z.optional(z.nullable(z.string())),
  site: z.optional(z.nullable(z.string())),
  round: z.optional(z.nullable(z.string())),
});

type OpeningExplorerMastersGame = z.infer<typeof OpeningExplorerMastersGame>;

export { OpeningExplorerMastersGame };
