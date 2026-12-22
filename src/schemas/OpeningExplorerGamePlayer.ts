import * as z from "minizod";

const OpeningExplorerGamePlayer = z.object({
  name: z.string(),
  title: z.optional(z.string()),
  rating: z.int(),
});

type OpeningExplorerGamePlayer = z.infer<typeof OpeningExplorerGamePlayer>;

export { OpeningExplorerGamePlayer };
