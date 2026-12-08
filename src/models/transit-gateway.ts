import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-api.js";
import { tagSchema, type Tag } from "./tag.js";
import { transitGatewayOptionsSchema, type TransitGatewayOptions } from "./transit-gateway-options.js";

export type TransitGateway = {
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The Amazon Resource Name (ARN) of the transit gateway. */
  transitGatewayArn?: string;
  /** The state of the transit gateway. */
  state?: StateAmazonElasticComputeCloudTransitGatewayApi;
  /** The ID of the Amazon Web Services account that owns the transit gateway. */
  ownerId?: string;
  /** The description of the transit gateway. */
  description?: string;
  /** The creation time. */
  creationTime?: Date;
  options?: TransitGatewayOptions;
  /** The tags for the transit gateway. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewaySchema: Schema<TransitGateway> = s.object<TransitGateway>(
  {
    transitGatewayId: s.optional(s.string()),
    transitGatewayArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayApiSchema)),
    ownerId: s.optional(s.string()),
    description: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    options: s.optional(s.lazy(() => transitGatewayOptionsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      transitGatewayId: "TransitGatewayId",
      transitGatewayArn: "TransitGatewayArn",
      state: "State",
      ownerId: "OwnerId",
      description: "Description",
      creationTime: "CreationTime",
      options: "Options",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
