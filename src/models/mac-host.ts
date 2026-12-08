import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MacHost = {
  /** The EC2 Mac Dedicated Host ID. */
  hostId?: string;
  /**
   * The latest macOS versions that the EC2 Mac Dedicated Host can launch without being upgraded.
   */
  macOsLatestSupportedVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macHostSchema: Schema<MacHost> = s.object<MacHost>(
  {
    hostId: s.optional(s.string()),
    macOsLatestSupportedVersions: s.optional(s.array(s.string())),
    _keysMap: {
      hostId: "HostId",
      macOsLatestSupportedVersions: "MacOSLatestSupportedVersions",
    },
  },
  { additionalProperties: s.json() },
);
