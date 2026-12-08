import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeVpnSchema, type ResourceTypeVpn } from "./resource-type-vpn.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-route-table-propagation-api.js";

export type TransitGatewayPropagation = {
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The resource type. Note that the tgw-peering resource type has been deprecated. */
  resourceType?: ResourceTypeVpn;
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId?: string;
  /** The state. */
  state?: StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi;
  /** The ID of the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncementId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPropagationSchema: Schema<TransitGatewayPropagation> =
  s.object<TransitGatewayPropagation>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeVpnSchema)),
      transitGatewayRouteTableId: s.optional(s.string()),
      state: s.optional(
        s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApiSchema),
      ),
      transitGatewayRouteTableAnnouncementId: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        state: "State",
        transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
      },
    },
    { additionalProperties: s.json() },
  );
