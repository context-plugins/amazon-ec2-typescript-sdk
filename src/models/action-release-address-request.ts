import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionReleaseAddressRequest = {
  /** @default "ReleaseAddress" */
  action?: "ReleaseAddress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The allocation ID. This parameter is required. */
  allocationId?: string;
  /** Deprecated. */
  publicIp?: string;
  /**
   * The set of Availability Zones, Local Zones, or Wavelength Zones from which Amazon Web Services
   * advertises IP addresses. If you provide an incorrect network border group, you receive an
   * InvalidAddress.NotFound error.
   */
  networkBorderGroup?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReleaseAddressRequestSchema: Schema<ActionReleaseAddressRequest> =
  s.object<ActionReleaseAddressRequest>(
    {
      action: s.defaulted(s.literal("ReleaseAddress"), "ReleaseAddress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      allocationId: s.optional(s.string()),
      publicIp: s.optional(s.string()),
      networkBorderGroup: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        allocationId: "AllocationId",
        publicIp: "PublicIp",
        networkBorderGroup: "NetworkBorderGroup",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
