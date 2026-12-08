import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoipCidr = {
  /** An address range in a customer-owned IP address space. */
  cidr?: string;
  /** The ID of the address pool. */
  coipPoolId?: string;
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coipCidrSchema: Schema<CoipCidr> = s.object<CoipCidr>(
  {
    cidr: s.optional(s.string()),
    coipPoolId: s.optional(s.string()),
    localGatewayRouteTableId: s.optional(s.string()),
    _keysMap: {
      cidr: "Cidr",
      coipPoolId: "CoipPoolId",
      localGatewayRouteTableId: "LocalGatewayRouteTableId",
    },
  },
  { additionalProperties: s.json() },
);
