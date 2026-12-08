import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeprovisionIpamPoolCidrRequest = {
  /** @default "DeprovisionIpamPoolCidr" */
  action?: "DeprovisionIpamPoolCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the pool that has the CIDR you want to deprovision. */
  ipamPoolId: string;
  /** The CIDR which you want to deprovision from the pool. */
  cidr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeprovisionIpamPoolCidrRequestSchema: Schema<ActionDeprovisionIpamPoolCidrRequest> =
  s.object<ActionDeprovisionIpamPoolCidrRequest>(
    {
      action: s.defaulted(s.literal("DeprovisionIpamPoolCidr"), "DeprovisionIpamPoolCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      cidr: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
