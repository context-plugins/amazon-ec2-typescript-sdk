import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type VpnConcentrator = {
  /** The ID of the VPN concentrator. */
  vpnConcentratorId?: string;
  /** The current state of the VPN concentrator. */
  state?: string;
  /** The ID of the transit gateway associated with the VPN concentrator. */
  transitGatewayId?: string;
  /** The ID of the transit gateway attachment for the VPN concentrator. */
  transitGatewayAttachmentId?: string;
  /** The type of VPN concentrator. */
  type?: string;
  /** Any tags assigned to the VPN concentrator. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnConcentratorSchema: Schema<VpnConcentrator> = s.object<VpnConcentrator>(
  {
    vpnConcentratorId: s.optional(s.string()),
    state: s.optional(s.string()),
    transitGatewayId: s.optional(s.string()),
    transitGatewayAttachmentId: s.optional(s.string()),
    type: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      vpnConcentratorId: "VpnConcentratorId",
      state: "State",
      transitGatewayId: "TransitGatewayId",
      transitGatewayAttachmentId: "TransitGatewayAttachmentId",
      type: "Type",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
