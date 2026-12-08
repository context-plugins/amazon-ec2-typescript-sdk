import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamRoutingPolicyRegistrationDeltaSchema,
  type IpamRoutingPolicyRegistrationDelta,
} from "./ipam-routing-policy-registration-delta.js";

export type BatchModifyIpamRoutingPolicyRegistrationsResult = {
  ipamRoutingPolicyRegistrationDelta?: IpamRoutingPolicyRegistrationDelta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchModifyIpamRoutingPolicyRegistrationsResultSchema: Schema<BatchModifyIpamRoutingPolicyRegistrationsResult> =
  s.object<BatchModifyIpamRoutingPolicyRegistrationsResult>(
    {
      ipamRoutingPolicyRegistrationDelta: s.optional(s.lazy(() => ipamRoutingPolicyRegistrationDeltaSchema)),
      _keysMap: {
        ipamRoutingPolicyRegistrationDelta: "IpamRoutingPolicyRegistrationDelta",
      },
    },
    { additionalProperties: s.json() },
  );
