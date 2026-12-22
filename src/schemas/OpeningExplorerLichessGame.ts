import * as z from "minizod";

import { GameColor } from "./GameColor";
import { OpeningExplorerGamePlayer } from "./OpeningExplorerGamePlayer";
import { Speed } from "./Speed";

const OpeningExplorerLichessGame = z.object({
  id: z.string(),
  url: z.string(),
  winner: z.union([GameColor, z.null()]),
  speed: z.optional(Speed),
  mode: z.literal(["rated", "casual"]),
  white: OpeningExplorerGamePlayer,
  black: OpeningExplorerGamePlayer,
  year: z.int(),
  month: z.string(),
});

type OpeningExplorerLichessGame = z.infer<typeof OpeningExplorerLichessGame>;

export { OpeningExplorerLichessGame };
