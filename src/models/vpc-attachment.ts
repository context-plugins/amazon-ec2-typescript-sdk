import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudVpnGatewayApiSchema,
  type StateAmazonElasticComputeCloudVpnGatewayApi,
} from "./state-amazon-elastic-compute-cloud-vpn-gateway-api.js";

export type VpcAttachment = {
  /** The ID of the VPC. */
  vpcId?: string;
  /** The current state of the attachment. */
  state?: StateAmazonElasticComputeCloudVpnGatewayApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcAttachmentSchema: Schema<VpcAttachment> = s.object<VpcAttachment>(
  {
    vpcId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudVpnGatewayApiSchema)),
    _keysMap: {
      vpcId: "VpcId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
