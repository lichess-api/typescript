import * as z from "minizod";

const StudyMetadata = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.int(),
  updatedAt: z.int(),
  topics: z.optional(z.array(z.string())),
});

type StudyMetadata = z.infer<typeof StudyMetadata>;

export { StudyMetadata };
