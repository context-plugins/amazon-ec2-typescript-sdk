import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NitroTpmInfo = {
  /** Indicates the supported NitroTPM versions. */
  supportedVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nitroTpmInfoSchema: Schema<NitroTpmInfo> = s.object<NitroTpmInfo>(
  {
    supportedVersions: s.optional(s.array(s.string())),
    _keysMap: {
      supportedVersions: "SupportedVersions",
    },
  },
  { additionalProperties: s.json() },
);
