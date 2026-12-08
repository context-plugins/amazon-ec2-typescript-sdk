import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of notification. */
export const ConnectionNotificationType = {
  Topic: "Topic",
} as const;
export type ConnectionNotificationType =
  | (typeof ConnectionNotificationType)[keyof typeof ConnectionNotificationType]
  | (string & {});

export const connectionNotificationTypeSchema: EnumSchema<ConnectionNotificationType> =
  s.enumOf<ConnectionNotificationType>(ConnectionNotificationType);
