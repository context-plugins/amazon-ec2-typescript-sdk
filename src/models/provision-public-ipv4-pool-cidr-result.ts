import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicIpv4PoolRangeSchema, type PublicIpv4PoolRange } from "./public-ipv4-pool-range.js";

export type ProvisionPublicIpv4PoolCidrResult = {
  /** The ID of the pool that you want to provision the CIDR to. */
  poolId?: string;
  poolAddressRange?: PublicIpv4PoolRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionPublicIpv4PoolCidrResultSchema: Schema<ProvisionPublicIpv4PoolCidrResult> =
  s.object<ProvisionPublicIpv4PoolCidrResult>(
    {
      poolId: s.optional(s.string()),
      poolAddressRange: s.optional(s.lazy(() => publicIpv4PoolRangeSchema)),
      _keysMap: {
        poolId: "PoolId",
        poolAddressRange: "PoolAddressRange",
      },
    },
    { additionalProperties: s.json() },
  );
