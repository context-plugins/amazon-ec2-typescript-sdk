import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrivateDnsDetails = {
  /** The private DNS name assigned to the VPC endpoint service. */
  privateDnsName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateDnsDetailsSchema: Schema<PrivateDnsDetails> = s.object<PrivateDnsDetails>(
  {
    privateDnsName: s.optional(s.string()),
    _keysMap: {
      privateDnsName: "PrivateDnsName",
    },
  },
  { additionalProperties: s.json() },
);
