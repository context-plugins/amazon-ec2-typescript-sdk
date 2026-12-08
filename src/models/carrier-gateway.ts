import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudCarrierGatewayApiSchema,
  type StateAmazonElasticComputeCloudCarrierGatewayApi,
} from "./state-amazon-elastic-compute-cloud-carrier-gateway-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CarrierGateway = {
  /** The ID of the carrier gateway. */
  carrierGatewayId?: string;
  /** The ID of the VPC associated with the carrier gateway. */
  vpcId?: string;
  /** The state of the carrier gateway. */
  state?: StateAmazonElasticComputeCloudCarrierGatewayApi;
  /** The Amazon Web Services account ID of the owner of the carrier gateway. */
  ownerId?: string;
  /** The tags assigned to the carrier gateway. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const carrierGatewaySchema: Schema<CarrierGateway> = s.object<CarrierGateway>(
  {
    carrierGatewayId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudCarrierGatewayApiSchema)),
    ownerId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      carrierGatewayId: "CarrierGatewayId",
      vpcId: "VpcId",
      state: "State",
      ownerId: "OwnerId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
