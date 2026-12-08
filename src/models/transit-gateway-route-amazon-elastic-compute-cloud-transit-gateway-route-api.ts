import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudLocalGatewayRouteApiSchema,
  type StateAmazonElasticComputeCloudLocalGatewayRouteApi,
} from "./state-amazon-elastic-compute-cloud-local-gateway-route-api.js";
import {
  transitGatewayRouteAttachmentSchema,
  type TransitGatewayRouteAttachment,
} from "./transit-gateway-route-attachment.js";
import { typeTransitGatewayRouteSchema, type TypeTransitGatewayRoute } from "./type-transit-gateway-route.js";

export type TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi = {
  /** The CIDR block used for destination matches. */
  destinationCidrBlock?: string;
  /** The ID of the prefix list used for destination matches. */
  prefixListId?: string;
  /** The ID of the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncementId?: string;
  /** The attachments. */
  transitGatewayAttachments?: TransitGatewayRouteAttachment[];
  /** The route type. */
  type?: TypeTransitGatewayRoute;
  /** The state of the route. */
  state?: StateAmazonElasticComputeCloudLocalGatewayRouteApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApiSchema: Schema<TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi> =
  s.object<TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi>(
    {
      destinationCidrBlock: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      transitGatewayRouteTableAnnouncementId: s.optional(s.string()),
      transitGatewayAttachments: s.optional(s.array(s.lazy(() => transitGatewayRouteAttachmentSchema))),
      type: s.optional(s.lazy(() => typeTransitGatewayRouteSchema)),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudLocalGatewayRouteApiSchema)),
      _keysMap: {
        destinationCidrBlock: "DestinationCidrBlock",
        prefixListId: "PrefixListId",
        transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
        transitGatewayAttachments: "TransitGatewayAttachments",
        type: "Type",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
