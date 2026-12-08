import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayMulticastDomainApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-multicast-domain-api.js";

export type SubnetAssociation = {
  /** The ID of the subnet. */
  subnetId?: string;
  /** The state of the subnet association. */
  state?: StateAmazonElasticComputeCloudTransitGatewayMulticastDomainApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetAssociationSchema: Schema<SubnetAssociation> = s.object<SubnetAssociation>(
  {
    subnetId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayMulticastDomainApiSchema)),
    _keysMap: {
      subnetId: "SubnetId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
