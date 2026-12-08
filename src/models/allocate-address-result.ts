import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";

export type AllocateAddressResult = {
  /** The ID that represents the allocation of the Elastic IP address. */
  allocationId?: string;
  /** The ID of an address pool that you own. */
  publicIpv4Pool?: string;
  /**
   * The set of Availability Zones, Local Zones, or Wavelength Zones from which Amazon Web Services
   * advertises IP addresses.
   */
  networkBorderGroup?: string;
  /** The network (vpc). */
  domain?: Domain;
  /** The customer-owned IP address. */
  customerOwnedIp?: string;
  /** The ID of the customer-owned address pool. */
  customerOwnedIpv4Pool?: string;
  /**
   * The carrier IP address. Available only for network interfaces that reside in a subnet in a
   * Wavelength Zone.
   */
  carrierIp?: string;
  /** The Amazon-owned IP address. Not available when using an address pool that you own. */
  publicIp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allocateAddressResultSchema: Schema<AllocateAddressResult> = s.object<AllocateAddressResult>(
  {
    allocationId: s.optional(s.string()),
    publicIpv4Pool: s.optional(s.string()),
    networkBorderGroup: s.optional(s.string()),
    domain: s.optional(s.lazy(() => domainSchema)),
    customerOwnedIp: s.optional(s.string()),
    customerOwnedIpv4Pool: s.optional(s.string()),
    carrierIp: s.optional(s.string()),
    publicIp: s.optional(s.string()),
    _keysMap: {
      allocationId: "AllocationId",
      publicIpv4Pool: "PublicIpv4Pool",
      networkBorderGroup: "NetworkBorderGroup",
      domain: "Domain",
      customerOwnedIp: "CustomerOwnedIp",
      customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
      carrierIp: "CarrierIp",
      publicIp: "PublicIp",
    },
  },
  { additionalProperties: s.json() },
);
