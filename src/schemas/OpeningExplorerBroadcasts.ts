import * as z from "minizod";

import { OpeningExplorerBroadcastsGame } from "./OpeningExplorerBroadcastsGame";
import { OpeningExplorerOpening } from "./OpeningExplorerOpening";

const OpeningExplorerBroadcasts = z.object({
  opening: z.union([OpeningExplorerOpening, z.null()]),
  white: z.int(),
  draws: z.int(),
  black: z.int(),
  moves: z.array(
    z.object({
      uci: z.string(),
      san: z.string(),
      averageRating: z.optional(z.int()),
      averageOpponentRating: z.optional(z.int()),
      performance: z.optional(z.int()),
      white: z.int(),
      draws: z.int(),
      black: z.int(),
      game: z.union([OpeningExplorerBroadcastsGame, z.null()]),
      opening: z.union([OpeningExplorerOpening, z.null()]),
    }),
  ),
  topGames: z.array(
    z.intersection(
      z.object({ uci: z.string() }),
      OpeningExplorerBroadcastsGame,
    ),
  ),
  recentGames: z.array(
    z.intersection(
      z.object({ uci: z.string() }),
      OpeningExplorerBroadcastsGame,
    ),
  ),
  history: z.optional(
    z.array(
      z.object({
        month: z.string(),
        white: z.int(),
        draws: z.int(),
        black: z.int(),
      }),
    ),
  ),
});

type OpeningExplorerBroadcasts = z.infer<typeof OpeningExplorerBroadcasts>;

export { OpeningExplorerBroadcasts };
