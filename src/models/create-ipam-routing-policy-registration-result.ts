import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamRoutingPolicyRegistrationDeltaSchema,
  type IpamRoutingPolicyRegistrationDelta,
} from "./ipam-routing-policy-registration-delta.js";

export type CreateIpamRoutingPolicyRegistrationResult = {
  ipamRoutingPolicyRegistrationDelta?: IpamRoutingPolicyRegistrationDelta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpamRoutingPolicyRegistrationResultSchema: Schema<CreateIpamRoutingPolicyRegistrationResult> =
  s.object<CreateIpamRoutingPolicyRegistrationResult>(
    {
      ipamRoutingPolicyRegistrationDelta: s.optional(s.lazy(() => ipamRoutingPolicyRegistrationDeltaSchema)),
      _keysMap: {
        ipamRoutingPolicyRegistrationDelta: "IpamRoutingPolicyRegistrationDelta",
      },
    },
    { additionalProperties: s.json() },
  );
