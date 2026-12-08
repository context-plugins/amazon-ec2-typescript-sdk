import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedResourceVisibilitySettingsSchema,
  type ManagedResourceVisibilitySettings,
} from "./managed-resource-visibility-settings.js";

export type ModifyManagedResourceVisibilityResult = {
  visibility?: ManagedResourceVisibilitySettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyManagedResourceVisibilityResultSchema: Schema<ModifyManagedResourceVisibilityResult> =
  s.object<ModifyManagedResourceVisibilityResult>(
    {
      visibility: s.optional(s.lazy(() => managedResourceVisibilitySettingsSchema)),
      _keysMap: {
        visibility: "Visibility",
      },
    },
    { additionalProperties: s.json() },
  );
