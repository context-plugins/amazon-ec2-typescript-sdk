import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPoolCidrFailureReasonSchema,
  type IpamPoolCidrFailureReason,
} from "./ipam-pool-cidr-failure-reason.js";
import { stateIpamPoolCidrSchema, type StateIpamPoolCidr } from "./state-ipam-pool-cidr.js";

export type IpamPoolCidr = {
  /**
   * The CIDR provisioned to the IPAM pool. A CIDR is a representation of an IP address and its
   * associated network mask (or netmask) and refers to a range of IP addresses. An IPv4 CIDR
   * example is 10.24.34.0/23. An IPv6 CIDR example is 2001:DB8::/32.
   */
  cidr?: string;
  /** The state of the CIDR. */
  state?: StateIpamPoolCidr;
  failureReason?: IpamPoolCidrFailureReason;
  /** The IPAM pool CIDR ID. */
  ipamPoolCidrId?: string;
  /**
   * The netmask length of the CIDR you'd like to provision to a pool. Can be used for provisioning
   * Amazon-provided IPv6 CIDRs to top-level pools and for provisioning CIDRs to pools with source
   * pools. Cannot be used to provision BYOIP CIDRs to top-level pools. "NetmaskLength" or "Cidr" is
   * required.
   */
  netmaskLength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPoolCidrSchema: Schema<IpamPoolCidr> = s.object<IpamPoolCidr>(
  {
    cidr: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateIpamPoolCidrSchema)),
    failureReason: s.optional(s.lazy(() => ipamPoolCidrFailureReasonSchema)),
    ipamPoolCidrId: s.optional(s.string()),
    netmaskLength: s.optional(s.int()),
    _keysMap: {
      cidr: "Cidr",
      state: "State",
      failureReason: "FailureReason",
      ipamPoolCidrId: "IpamPoolCidrId",
      netmaskLength: "NetmaskLength",
    },
  },
  { additionalProperties: s.json() },
);
