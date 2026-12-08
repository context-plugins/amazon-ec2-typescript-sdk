import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateVerifiedAccessEndpointPortRange = {
  /** The start of the port range. */
  fromPort?: number;
  /** The end of the port range. */
  toPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVerifiedAccessEndpointPortRangeSchema: Schema<CreateVerifiedAccessEndpointPortRange> =
  s.object<CreateVerifiedAccessEndpointPortRange>(
    {
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      _keysMap: {
        fromPort: "FromPort",
        toPort: "ToPort",
      },
    },
    { additionalProperties: s.json() },
  );
