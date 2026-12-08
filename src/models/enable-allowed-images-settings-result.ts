import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedImagesSettingsStateEnableAllowedImagesSettingsResultSchema,
  type AllowedImagesSettingsStateEnableAllowedImagesSettingsResult,
} from "./allowed-images-settings-state-enable-allowed-images-settings-result.js";

export type EnableAllowedImagesSettingsResult = {
  /** Returns enabled or audit-mode if the request succeeds; otherwise, it returns an error. */
  allowedImagesSettingsState?: AllowedImagesSettingsStateEnableAllowedImagesSettingsResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableAllowedImagesSettingsResultSchema: Schema<EnableAllowedImagesSettingsResult> =
  s.object<EnableAllowedImagesSettingsResult>(
    {
      allowedImagesSettingsState: s.optional(
        s.lazy(() => allowedImagesSettingsStateEnableAllowedImagesSettingsResultSchema),
      ),
      _keysMap: {
        allowedImagesSettingsState: "AllowedImagesSettingsState",
      },
    },
    { additionalProperties: s.json() },
  );
