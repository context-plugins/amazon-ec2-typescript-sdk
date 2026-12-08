import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns disabled if the request succeeds; otherwise, it returns an error. */
export const AllowedImagesSettingsState = {
  Disabled: "disabled",
} as const;
export type AllowedImagesSettingsState =
  | (typeof AllowedImagesSettingsState)[keyof typeof AllowedImagesSettingsState]
  | (string & {});

export const allowedImagesSettingsStateSchema: EnumSchema<AllowedImagesSettingsState> =
  s.enumOf<AllowedImagesSettingsState>(AllowedImagesSettingsState);
