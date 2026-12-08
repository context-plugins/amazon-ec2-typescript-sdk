import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionProvisionPublicIpv4PoolCidrRequest = {
  /** @default "ProvisionPublicIpv4PoolCidr" */
  action?: "ProvisionPublicIpv4PoolCidr";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM pool you would like to use to allocate this CIDR. */
  ipamPoolId: string;
  /** The ID of the public IPv4 pool you would like to use for this CIDR. */
  poolId: string;
  /**
   * The netmask length of the CIDR you would like to allocate to the public IPv4 pool. The least
   * specific netmask length you can define is 24.
   */
  netmaskLength: number;
  /**
   * The Availability Zone (AZ) or Local Zone (LZ) network border group that the resource that the
   * IP address is assigned to is in. Defaults to an AZ network border group. For more information
   * on available Local Zones, see Local Zone availability in the Amazon EC2 User Guide.
   */
  networkBorderGroup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionProvisionPublicIpv4PoolCidrRequestSchema: Schema<ActionProvisionPublicIpv4PoolCidrRequest> =
  s.object<ActionProvisionPublicIpv4PoolCidrRequest>(
    {
      action: s.defaulted(s.literal("ProvisionPublicIpv4PoolCidr"), "ProvisionPublicIpv4PoolCidr"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      poolId: s.string(),
      netmaskLength: s.int(),
      networkBorderGroup: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        poolId: "PoolId",
        netmaskLength: "NetmaskLength",
        networkBorderGroup: "NetworkBorderGroup",
      },
    },
    { additionalProperties: s.json() },
  );
