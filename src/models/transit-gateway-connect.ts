import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayConnectApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayConnectApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-connect-api.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  transitGatewayConnectOptionsSchema,
  type TransitGatewayConnectOptions,
} from "./transit-gateway-connect-options.js";

export type TransitGatewayConnect = {
  /** The ID of the Connect attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the attachment from which the Connect attachment was created. */
  transportTransitGatewayAttachmentId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The state of the attachment. */
  state?: StateAmazonElasticComputeCloudTransitGatewayConnectApi;
  /** The creation time. */
  creationTime?: Date;
  options?: TransitGatewayConnectOptions;
  /** The tags for the attachment. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConnectSchema: Schema<TransitGatewayConnect> = s.object<TransitGatewayConnect>(
  {
    transitGatewayAttachmentId: s.optional(s.string()),
    transportTransitGatewayAttachmentId: s.optional(s.string()),
    transitGatewayId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayConnectApiSchema)),
    creationTime: s.optional(s.dateTime()),
    options: s.optional(s.lazy(() => transitGatewayConnectOptionsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      transitGatewayAttachmentId: "TransitGatewayAttachmentId",
      transportTransitGatewayAttachmentId: "TransportTransitGatewayAttachmentId",
      transitGatewayId: "TransitGatewayId",
      state: "State",
      creationTime: "CreationTime",
      options: "Options",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
