import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateIpamRoutingPolicyRegistrationDeltaSchema,
  type StateIpamRoutingPolicyRegistrationDelta,
} from "./state-ipam-routing-policy-registration-delta.js";

export type IpamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApi = {
  /** The unique identifier of the delta. */
  deltaId?: string;
  /** The JSON specification describing the changes applied in this delta. */
  deltaJson?: string;
  /** The state of the delta. Valid values: pending | published | failed. */
  state?: StateIpamRoutingPolicyRegistrationDelta;
  /** A message describing the current state, including error information if the delta failed. */
  stateMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApiSchema: Schema<IpamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApi> =
  s.object<IpamRoutingPolicyRegistrationDeltaAmazonElasticComputeCloudOperationsApi>(
    {
      deltaId: s.optional(s.string()),
      deltaJson: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateIpamRoutingPolicyRegistrationDeltaSchema)),
      stateMessage: s.optional(s.string()),
      _keysMap: {
        deltaId: "DeltaId",
        deltaJson: "DeltaJson",
        state: "State",
        stateMessage: "StateMessage",
      },
    },
    { additionalProperties: s.json() },
  );
