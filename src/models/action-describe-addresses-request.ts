import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeAddressesRequest = {
  /** @default "DescribeAddresses" */
  action?: "DescribeAddresses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** One or more Elastic IP addresses. Default: Describes all your Elastic IP addresses. */
  publicIps?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters. Filter names and values are case-sensitive. allocation-id - The allocation
   * ID for the address. association-id - The association ID for the address. instance-id - The ID
   * of the instance the address is associated with, if any. network-border-group - A unique set of
   * Availability Zones, Local Zones, or Wavelength Zones from where Amazon Web Services advertises
   * IP addresses. network-interface-id - The ID of the network interface that the address is
   * associated with, if any. network-interface-owner-id - The Amazon Web Services account ID of the
   * owner. private-ip-address - The pri
   */
  filters?: Filter[];
  /** Information about the allocation IDs. */
  allocationIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAddressesRequestSchema: Schema<ActionDescribeAddressesRequest> =
  s.object<ActionDescribeAddressesRequest>(
    {
      action: s.defaulted(s.literal("DescribeAddresses"), "DescribeAddresses"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      publicIps: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      allocationIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        publicIps: "PublicIps",
        dryRun: "DryRun",
        filters: "Filters",
        allocationIds: "AllocationIds",
      },
    },
    { additionalProperties: s.json() },
  );
