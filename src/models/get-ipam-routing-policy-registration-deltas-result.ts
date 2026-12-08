import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApiSchema,
  type IpamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApi,
} from "./ipam-routing-policy-registration-delta-amazon-elastic-compute-cloud-operations-api.js";

export type GetIpamRoutingPolicyRegistrationDeltasResult = {
  /** The routing policy registration deltas. */
  ipamRoutingPolicyRegistrationDeltas?: IpamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApi[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamRoutingPolicyRegistrationDeltasResultSchema: Schema<GetIpamRoutingPolicyRegistrationDeltasResult> =
  s.object<GetIpamRoutingPolicyRegistrationDeltasResult>(
    {
      ipamRoutingPolicyRegistrationDeltas: s.optional(
        s.array(s.lazy(() => ipamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApiSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamRoutingPolicyRegistrationDeltas: "IpamRoutingPolicyRegistrationDeltas",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
