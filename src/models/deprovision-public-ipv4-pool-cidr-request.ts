import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprovisionPublicIpv4PoolCidrRequest = {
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

export const deprovisionPublicIpv4PoolCidrRequestSchema: Schema<DeprovisionPublicIpv4PoolCidrRequest> =
  s.object<DeprovisionPublicIpv4PoolCidrRequest>(
    {
      dryRun: s.optional(s.boolean()),
      poolId: s.string(),
      cidr: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        poolId: "PoolId",
        cidr: "Cidr",
      },
    },
    { additionalProperties: s.json() },
  );
