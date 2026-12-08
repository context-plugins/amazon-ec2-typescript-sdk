import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePublicIpv4PoolResult = {
  /** The ID of the public IPv4 pool. */
  poolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPublicIpv4PoolResultSchema: Schema<CreatePublicIpv4PoolResult> =
  s.object<CreatePublicIpv4PoolResult>(
    {
      poolId: s.optional(s.string()),
      _keysMap: {
        poolId: "PoolId",
      },
    },
    { additionalProperties: s.json() },
  );
