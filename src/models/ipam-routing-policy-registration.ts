import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateIpamRoutingPolicyRegistrationSchema,
  type StateIpamRoutingPolicyRegistration,
} from "./state-ipam-routing-policy-registration.js";

export type IpamRoutingPolicyRegistration = {
  /** The IP address prefix in CIDR notation authorized by the ROA. */
  cidr?: string;
  /** The Autonomous System Numbers (ASNs) authorized to originate the prefix. */
  asns?: string[];
  /**
   * Specifies whether to permit more specific route announcements than the CIDR prefix. When
   * enabled, ASNs can announce sub-prefixes of the authorized CIDR up to the specified maximum
   * length. Default: false.
   */
  permitMoreSpecificAnnouncements?: boolean;
  /** The maximum prefix length that the ASNs are authorized to announce. */
  maxLength?: number;
  /** The description of the routing policy registration. */
  description?: string;
  /** The ID of the most recent delta that modified this registration. */
  latestDeltaId?: string;
  /**
   * The state of the routing policy registration. Valid values: pending-activate | activate-failed
   * | create-in-progress | create-complete | update-in-progress | update-complete |
   * delete-in-progress | delete-complete.
   */
  state?: StateIpamRoutingPolicyRegistration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamRoutingPolicyRegistrationSchema: Schema<IpamRoutingPolicyRegistration> =
  s.object<IpamRoutingPolicyRegistration>(
    {
      cidr: s.optional(s.string()),
      asns: s.optional(s.array(s.string())),
      permitMoreSpecificAnnouncements: s.optional(s.boolean()),
      maxLength: s.optional(s.int()),
      description: s.optional(s.string()),
      latestDeltaId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateIpamRoutingPolicyRegistrationSchema)),
      _keysMap: {
        cidr: "Cidr",
        asns: "Asns",
        permitMoreSpecificAnnouncements: "PermitMoreSpecificAnnouncements",
        maxLength: "MaxLength",
        description: "Description",
        latestDeltaId: "LatestDeltaId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
