import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamRoutingPolicyRegistrationSchema,
  type IpamRoutingPolicyRegistration,
} from "./ipam-routing-policy-registration.js";

export type GetIpamRoutingPolicyRegistrationsResult = {
  /** The routing policy registrations. */
  ipamRoutingPolicyRegistrations?: IpamRoutingPolicyRegistration[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamRoutingPolicyRegistrationsResultSchema: Schema<GetIpamRoutingPolicyRegistrationsResult> =
  s.object<GetIpamRoutingPolicyRegistrationsResult>(
    {
      ipamRoutingPolicyRegistrations: s.optional(s.array(s.lazy(() => ipamRoutingPolicyRegistrationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamRoutingPolicyRegistrations: "IpamRoutingPolicyRegistrations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
