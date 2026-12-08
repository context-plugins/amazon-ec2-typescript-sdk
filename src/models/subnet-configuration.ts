import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubnetConfiguration = {
  /** The ID of the subnet. */
  subnetId?: string;
  /**
   * The IPv4 address to assign to the endpoint network interface in the subnet. You must provide an
   * IPv4 address if the VPC endpoint supports IPv4. If you specify an IPv4 address when modifying a
   * VPC endpoint, we replace the existing endpoint network interface with a new endpoint network
   * interface with this IP address. This process temporarily disconnects the subnet and the VPC
   * endpoint.
   */
  ipv4?: string;
  /**
   * The IPv6 address to assign to the endpoint network interface in the subnet. You must provide an
   * IPv6 address if the VPC endpoint supports IPv6. If you specify an IPv6 address when modifying a
   * VPC endpoint, we replace the existing endpoint network interface with a new endpoint network
   * interface with this IP address. This process temporarily disconnects the subnet and the VPC
   * endpoint.
   */
  ipv6?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetConfigurationSchema: Schema<SubnetConfiguration> = s.object<SubnetConfiguration>(
  {
    subnetId: s.optional(s.string()),
    ipv4: s.optional(s.string()),
    ipv6: s.optional(s.string()),
    _keysMap: {
      subnetId: "SubnetId",
      ipv4: "Ipv4",
      ipv6: "Ipv6",
    },
  },
  { additionalProperties: s.json() },
);
