import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudEgressOnlyInternetGatewayApiSchema,
  type StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi,
} from "./state-amazon-elastic-compute-cloud-egress-only-internet-gateway-api.js";

export type InternetGatewayAttachment = {
  /**
   * The current state of the attachment. For an internet gateway, the state is available when
   * attached to a VPC; otherwise, this value is not returned.
   */
  state?: StateAmazonElasticComputeCloudEgressOnlyInternetGatewayApi;
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internetGatewayAttachmentSchema: Schema<InternetGatewayAttachment> =
  s.object<InternetGatewayAttachment>(
    {
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudEgressOnlyInternetGatewayApiSchema)),
      vpcId: s.optional(s.string()),
      _keysMap: {
        state: "State",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
