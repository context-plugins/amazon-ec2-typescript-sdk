import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicIpv4PoolRangeSchema, type PublicIpv4PoolRange } from "./public-ipv4-pool-range.js";
import { tagSchema, type Tag } from "./tag.js";

export type PublicIpv4Pool = {
  /** The ID of the address pool. */
  poolId?: string;
  /** A description of the address pool. */
  description?: string;
  /** The address ranges. */
  poolAddressRanges?: PublicIpv4PoolRange[];
  /** The total number of addresses. */
  totalAddressCount?: number;
  /** The total number of available addresses. */
  totalAvailableAddressCount?: number;
  /**
   * The name of the location from which the address pool is advertised. A network border group is a
   * unique set of Availability Zones or Local Zones from where Amazon Web Services advertises
   * public IP addresses.
   */
  networkBorderGroup?: string;
  /** Any tags for the address pool. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicIpv4PoolSchema: Schema<PublicIpv4Pool> = s.object<PublicIpv4Pool>(
  {
    poolId: s.optional(s.string()),
    description: s.optional(s.string()),
    poolAddressRanges: s.optional(s.array(s.lazy(() => publicIpv4PoolRangeSchema))),
    totalAddressCount: s.optional(s.int()),
    totalAvailableAddressCount: s.optional(s.int()),
    networkBorderGroup: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      poolId: "PoolId",
      description: "Description",
      poolAddressRanges: "PoolAddressRanges",
      totalAddressCount: "TotalAddressCount",
      totalAvailableAddressCount: "TotalAvailableAddressCount",
      networkBorderGroup: "NetworkBorderGroup",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
