import * as z from "minizod";

import { GameColor } from "./GameColor";
import { OpeningExplorerBroadcastsGamePlayer } from "./OpeningExplorerBroadcastsGamePlayer";
import { Speed } from "./Speed";

const OpeningExplorerBroadcastsGame = z.object({
  url: z.string(),
  winner: z.union([GameColor, z.null()]),
  speed: z.optional(Speed),
  white: OpeningExplorerBroadcastsGamePlayer,
  black: OpeningExplorerBroadcastsGamePlayer,
  year: z.int(),
  month: z.nullable(z.string()),
  event: z.nullable(z.string()),
  site: z.nullable(z.string()),
  round: z.nullable(z.string()),
  broadcastName: z.string(),
});

type OpeningExplorerBroadcastsGame = z.infer<
  typeof OpeningExplorerBroadcastsGame
>;

export { OpeningExplorerBroadcastsGame };
