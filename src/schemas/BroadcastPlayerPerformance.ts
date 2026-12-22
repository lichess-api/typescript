import * as z from "minizod";

import { FideTimeControl } from "./FideTimeControl";

const BroadcastPlayerPerformance = z.record(
  FideTimeControl,
  z.object({
    rating: z.int(),
    isUncertain: z.boolean(),
  }),
);

type BroadcastPlayerPerformance = z.infer<typeof BroadcastPlayerPerformance>;

export { BroadcastPlayerPerformance };
