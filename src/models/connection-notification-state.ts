import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the notification. */
export const ConnectionNotificationState = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type ConnectionNotificationState =
  | (typeof ConnectionNotificationState)[keyof typeof ConnectionNotificationState]
  | (string & {});

export const connectionNotificationStateSchema: EnumSchema<ConnectionNotificationState> =
  s.enumOf<ConnectionNotificationState>(ConnectionNotificationState);
