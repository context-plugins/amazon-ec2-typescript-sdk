import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultVisibilitySchema, type DefaultVisibility } from "./default-visibility.js";

export type ManagedResourceVisibilitySettings = {
  /**
   * The default visibility setting for managed resources. A value of hidden indicates that managed
   * resources are not included in Describe operation responses by default. A value of visible
   * indicates that managed resources are included by default.
   */
  defaultVisibility?: DefaultVisibility;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedResourceVisibilitySettingsSchema: Schema<ManagedResourceVisibilitySettings> =
  s.object<ManagedResourceVisibilitySettings>(
    {
      defaultVisibility: s.optional(s.lazy(() => defaultVisibilitySchema)),
      _keysMap: {
        defaultVisibility: "DefaultVisibility",
      },
    },
    { additionalProperties: s.json() },
  );
