import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeVpnSchema, type ResourceTypeVpn } from "./resource-type-vpn.js";

export type TransitGatewayRouteAttachment = {
  /** The ID of the resource. */
  resourceId?: string;
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The resource type. Note that the tgw-peering resource type has been deprecated. */
  resourceType?: ResourceTypeVpn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteAttachmentSchema: Schema<TransitGatewayRouteAttachment> =
  s.object<TransitGatewayRouteAttachment>(
    {
      resourceId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeVpnSchema)),
      _keysMap: {
        resourceId: "ResourceId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
