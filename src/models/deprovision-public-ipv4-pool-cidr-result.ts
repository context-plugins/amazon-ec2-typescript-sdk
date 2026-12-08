import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeprovisionPublicIpv4PoolCidrResult = {
  /** The ID of the pool that you deprovisioned the CIDR from. */
  poolId?: string;
  /** The deprovisioned CIDRs. */
  deprovisionedAddresses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deprovisionPublicIpv4PoolCidrResultSchema: Schema<DeprovisionPublicIpv4PoolCidrResult> =
  s.object<DeprovisionPublicIpv4PoolCidrResult>(
    {
      poolId: s.optional(s.string()),
      deprovisionedAddresses: s.optional(s.array(s.string())),
      _keysMap: {
        poolId: "PoolId",
        deprovisionedAddresses: "DeprovisionedAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
