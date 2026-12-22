import * as z from "minizod";

import { BroadcastPlayerPerformance } from "./BroadcastPlayerPerformance";
import { BroadcastPlayerTiebreak } from "./BroadcastPlayerTiebreak";
import { BroadcastPlayerWithFed } from "./BroadcastPlayerWithFed";
import { StatByFideTC } from "./StatByFideTC";

const BroadcastPlayerEntry = z.intersection(
  BroadcastPlayerWithFed,
  z.object({
    score: z.optional(z.number()),
    played: z.optional(z.int()),
    ratingDiffs: z.optional(StatByFideTC),
    ratingsMap: z.optional(StatByFideTC),
    performances: z.optional(BroadcastPlayerPerformance),
    tiebreaks: z.optional(
      z.array(BroadcastPlayerTiebreak).check(z.maxLength(5)),
    ),
    rank: z.optional(z.int().check(z.minimum(1))),
  }),
);

type BroadcastPlayerEntry = z.infer<typeof BroadcastPlayerEntry>;

export { BroadcastPlayerEntry };
