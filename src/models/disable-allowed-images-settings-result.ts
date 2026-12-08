import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedImagesSettingsStateSchema,
  type AllowedImagesSettingsState,
} from "./allowed-images-settings-state.js";

export type DisableAllowedImagesSettingsResult = {
  /** Returns disabled if the request succeeds; otherwise, it returns an error. */
  allowedImagesSettingsState?: AllowedImagesSettingsState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableAllowedImagesSettingsResultSchema: Schema<DisableAllowedImagesSettingsResult> =
  s.object<DisableAllowedImagesSettingsResult>(
    {
      allowedImagesSettingsState: s.optional(s.lazy(() => allowedImagesSettingsStateSchema)),
      _keysMap: {
        allowedImagesSettingsState: "AllowedImagesSettingsState",
      },
    },
    { additionalProperties: s.json() },
  );
