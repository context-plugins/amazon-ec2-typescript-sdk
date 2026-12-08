import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { poolCidrBlockSchema, type PoolCidrBlock } from "./pool-cidr-block.js";
import { tagSchema, type Tag } from "./tag.js";

export type Ipv6Pool = {
  /** The ID of the address pool. */
  poolId?: string;
  /** The description for the address pool. */
  description?: string;
  /** The CIDR blocks for the address pool. */
  poolCidrBlocks?: PoolCidrBlock[];
  /** Any tags for the address pool. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv6PoolSchema: Schema<Ipv6Pool> = s.object<Ipv6Pool>(
  {
    poolId: s.optional(s.string()),
    description: s.optional(s.string()),
    poolCidrBlocks: s.optional(s.array(s.lazy(() => poolCidrBlockSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      poolId: "PoolId",
      description: "Description",
      poolCidrBlocks: "PoolCidrBlocks",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
