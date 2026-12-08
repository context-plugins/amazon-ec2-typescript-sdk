import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePublicIpv4PoolResult = {
  /** Information about the result of deleting the public IPv4 pool. */
  returnValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePublicIpv4PoolResultSchema: Schema<DeletePublicIpv4PoolResult> =
  s.object<DeletePublicIpv4PoolResult>(
    {
      returnValue: s.optional(s.boolean()),
      _keysMap: {
        returnValue: "ReturnValue",
      },
    },
    { additionalProperties: s.json() },
  );
