import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PeeringTgwInfo = {
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The ID of the core network where the transit gateway peer is located. */
  coreNetworkId?: string;
  /** The ID of the Amazon Web Services account that owns the transit gateway. */
  ownerId?: string;
  /** The Region of the transit gateway. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peeringTgwInfoSchema: Schema<PeeringTgwInfo> = s.object<PeeringTgwInfo>(
  {
    transitGatewayId: s.optional(s.string()),
    coreNetworkId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    region: s.optional(s.string()),
    _keysMap: {
      transitGatewayId: "TransitGatewayId",
      coreNetworkId: "CoreNetworkId",
      ownerId: "OwnerId",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);
