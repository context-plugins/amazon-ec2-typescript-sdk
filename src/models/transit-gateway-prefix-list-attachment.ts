import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeVpnSchema, type ResourceTypeVpn } from "./resource-type-vpn.js";

export type TransitGatewayPrefixListAttachment = {
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The resource type. Note that the tgw-peering resource type has been deprecated. */
  resourceType?: ResourceTypeVpn;
  /** The ID of the resource. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPrefixListAttachmentSchema: Schema<TransitGatewayPrefixListAttachment> =
  s.object<TransitGatewayPrefixListAttachment>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeVpnSchema)),
      resourceId: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
