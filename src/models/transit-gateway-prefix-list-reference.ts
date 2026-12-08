import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-prefix-list-reference-api.js";
import {
  transitGatewayPrefixListAttachmentSchema,
  type TransitGatewayPrefixListAttachment,
} from "./transit-gateway-prefix-list-attachment.js";

export type TransitGatewayPrefixListReference = {
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId?: string;
  /** The ID of the prefix list. */
  prefixListId?: string;
  /** The ID of the prefix list owner. */
  prefixListOwnerId?: string;
  /** The state of the prefix list reference. */
  state?: StateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApi;
  /** Indicates whether traffic that matches this route is dropped. */
  blackhole?: boolean;
  transitGatewayAttachment?: TransitGatewayPrefixListAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPrefixListReferenceSchema: Schema<TransitGatewayPrefixListReference> =
  s.object<TransitGatewayPrefixListReference>(
    {
      transitGatewayRouteTableId: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      prefixListOwnerId: s.optional(s.string()),
      state: s.optional(
        s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayPrefixListReferenceApiSchema),
      ),
      blackhole: s.optional(s.boolean()),
      transitGatewayAttachment: s.optional(s.lazy(() => transitGatewayPrefixListAttachmentSchema)),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        prefixListId: "PrefixListId",
        prefixListOwnerId: "PrefixListOwnerId",
        state: "State",
        blackhole: "Blackhole",
        transitGatewayAttachment: "TransitGatewayAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
