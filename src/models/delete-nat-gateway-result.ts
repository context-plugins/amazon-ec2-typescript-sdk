import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNatGatewayResult = {
  /** The ID of the NAT gateway. */
  natGatewayId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNatGatewayResultSchema: Schema<DeleteNatGatewayResult> = s.object<DeleteNatGatewayResult>(
  {
    natGatewayId: s.optional(s.string()),
    _keysMap: {
      natGatewayId: "NatGatewayId",
    },
  },
  { additionalProperties: s.json() },
);
