import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionAllocateAddressRequest = {
  /** @default "AllocateAddress" */
  action?: "AllocateAddress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The network (vpc). */
  domain?: Domain;
  /** The Elastic IP address to recover or an IPv4 address from an address pool. */
  address?: string;
  /**
   * The ID of an address pool that you own. Use this parameter to let Amazon EC2 select an address
   * from the address pool. To specify a specific address from the address pool, use the Address
   * parameter instead.
   */
  publicIpv4Pool?: string;
  /**
   * A unique set of Availability Zones, Local Zones, or Wavelength Zones from which Amazon Web
   * Services advertises IP addresses. Use this parameter to limit the IP address to this location.
   * IP addresses cannot move between network border groups.
   */
  networkBorderGroup?: string;
  /**
   * The ID of a customer-owned address pool. Use this parameter to let Amazon EC2 select an address
   * from the address pool. Alternatively, specify a specific address from the address pool.
   */
  customerOwnedIpv4Pool?: string;
  /** The tags to assign to the Elastic IP address. */
  tagSpecifications?: TagSpecification[];
  /**
   * The ID of an IPAM pool which has an Amazon-provided or BYOIP public IPv4 CIDR provisioned to
   * it. For more information, see Allocate sequential Elastic IP addresses from an IPAM pool in the
   * Amazon VPC IPAM User Guide.
   */
  ipamPoolId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAllocateAddressRequestSchema: Schema<ActionAllocateAddressRequest> =
  s.object<ActionAllocateAddressRequest>(
    {
      action: s.defaulted(s.literal("AllocateAddress"), "AllocateAddress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      domain: s.optional(s.lazy(() => domainSchema)),
      address: s.optional(s.string()),
      publicIpv4Pool: s.optional(s.string()),
      networkBorderGroup: s.optional(s.string()),
      customerOwnedIpv4Pool: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      ipamPoolId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        domain: "Domain",
        address: "Address",
        publicIpv4Pool: "PublicIpv4Pool",
        networkBorderGroup: "NetworkBorderGroup",
        customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
        tagSpecifications: "TagSpecifications",
        ipamPoolId: "IpamPoolId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
