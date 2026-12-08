import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailabilityZoneGeography = {
  /** The name of the geography, for example, United States of America. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneGeographySchema: Schema<AvailabilityZoneGeography> =
  s.object<AvailabilityZoneGeography>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
