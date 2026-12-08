import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveIpamOperatingRegion = {
  /** The name of the operating Region you want to remove. */
  regionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeIpamOperatingRegionSchema: Schema<RemoveIpamOperatingRegion> =
  s.object<RemoveIpamOperatingRegion>(
    {
      regionName: s.optional(s.string()),
      _keysMap: {
        regionName: "RegionName",
      },
    },
    { additionalProperties: s.json() },
  );
