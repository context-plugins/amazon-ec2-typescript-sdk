import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeletePublicIpv4PoolRequest = {
  /** @default "DeletePublicIpv4Pool" */
  action?: "DeletePublicIpv4Pool";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the public IPv4 pool you want to delete. */
  poolId: string;
  /**
   * The Availability Zone (AZ) or Local Zone (LZ) network border group that the resource that the
   * IP address is assigned to is in. Defaults to an AZ network border group. For more information
   * on available Local Zones, see Local Zone availability in the Amazon EC2 User Guide.
   */
  networkBorderGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeletePublicIpv4PoolRequestSchema: Schema<ActionDeletePublicIpv4PoolRequest> =
  s.object<ActionDeletePublicIpv4PoolRequest>(
    {
      action: s.defaulted(s.literal("DeletePublicIpv4Pool"), "DeletePublicIpv4Pool"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      poolId: s.string(),
      networkBorderGroup: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        poolId: "PoolId",
        networkBorderGroup: "NetworkBorderGroup",
      },
    },
    { additionalProperties: s.json() },
  );
