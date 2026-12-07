import z from "zod";

export const NewLabel = z.strictObject({
  name: z.string().normalize("NFKC").min(3).max(20),
});

export type Label = z.infer<typeof NewLabel> & {
  id: number;
};
