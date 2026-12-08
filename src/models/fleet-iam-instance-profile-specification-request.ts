import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetIamInstanceProfileSpecificationRequest = {
  /** The Amazon Resource Name (ARN) of the instance profile. */
  arn?: string;
  /** The name of the instance profile. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetIamInstanceProfileSpecificationRequestSchema: Schema<FleetIamInstanceProfileSpecificationRequest> =
  s.object<FleetIamInstanceProfileSpecificationRequest>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
