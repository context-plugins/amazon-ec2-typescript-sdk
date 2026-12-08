import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeprovisionPublicIpv4PoolCidrRequest = {
  /** @default "DeprovisionPublicIpv4PoolCidr" */
  action?: "DeprovisionPublicIpv4PoolCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the pool that you want to deprovision the CIDR from. */
  poolId: string;
  /** The CIDR you want to deprovision from the pool. */
  cidr: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeprovisionPublicIpv4PoolCidrRequestSchema: Schema<ActionDeprovisionPublicIpv4PoolCidrRequest> =
  s.object<ActionDeprovisionPublicIpv4PoolCidrRequest>(
    {
      action: s.defaulted(s.literal("DeprovisionPublicIpv4PoolCidr"), "DeprovisionPublicIpv4PoolCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      poolId: s.string(),
      cidr: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        poolId: "PoolId",
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
