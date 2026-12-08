import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CoipPool = {
  /** The ID of the address pool. */
  poolId?: string;
  /** The address ranges of the address pool. */
  poolCidrs?: string[];
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId?: string;
  /** The tags. */
  tags?: Tag[];
  /** The ARN of the address pool. */
  poolArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coipPoolSchema: Schema<CoipPool> = s.object<CoipPool>(
  {
    poolId: s.optional(s.string()),
    poolCidrs: s.optional(s.array(s.string())),
    localGatewayRouteTableId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    poolArn: s.optional(s.string()),
    _keysMap: {
      poolId: "PoolId",
      poolCidrs: "PoolCidrs",
      localGatewayRouteTableId: "LocalGatewayRouteTableId",
      tags: "Tags",
      poolArn: "PoolArn",
    },
  },
  { additionalProperties: s.json() },
);
