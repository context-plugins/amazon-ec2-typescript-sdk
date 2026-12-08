import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The direction for the route table announcement. */
export const AnnouncementDirection = {
  Outgoing: "outgoing",
  Incoming: "incoming",
} as const;
export type AnnouncementDirection =
  | (typeof AnnouncementDirection)[keyof typeof AnnouncementDirection]
  | (string & {});

export const announcementDirectionSchema: EnumSchema<AnnouncementDirection> =
  s.enumOf<AnnouncementDirection>(AnnouncementDirection);
