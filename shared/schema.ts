import { z } from "zod";

export const teamSchema = z.object({
  id: z.string(),
  name: z.string(),
  color: z.string(),
  members: z.array(z.string()),
});

export const gameScoreSchema = z.object({
  teamId: z.string(),
  game1: z.number().nullable(),
  game2: z.number().nullable(),
  game3: z.number().nullable(),
});

export const eventInfoSchema = z.object({
  id: z.string(),
  title: z.string(),
  time: z.string(),
  location: z.string(),
  address: z.string(),
});

export const photoSchema = z.object({
  id: z.string(),
  url: z.string(),
  uploadedAt: z.string(),
});

export type Team = z.infer<typeof teamSchema>;
export type GameScore = z.infer<typeof gameScoreSchema>;
export type EventInfo = z.infer<typeof eventInfoSchema>;
export type Photo = z.infer<typeof photoSchema>;
