import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailabilityZoneSubGeography = {
  /** The name of the sub-geography, for example, Oregon. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneSubGeographySchema: Schema<AvailabilityZoneSubGeography> =
  s.object<AvailabilityZoneSubGeography>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
