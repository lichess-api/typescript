import * as z from "minizod";

const OpeningExplorerBroadcastsGamePlayer = z.object({
  name: z.string(),
  title: z.optional(z.string()),
  fideId: z.optional(z.int()),
  rating: z.nullable(z.int()),
});

type OpeningExplorerBroadcastsGamePlayer = z.infer<
  typeof OpeningExplorerBroadcastsGamePlayer
>;

export { OpeningExplorerBroadcastsGamePlayer };
