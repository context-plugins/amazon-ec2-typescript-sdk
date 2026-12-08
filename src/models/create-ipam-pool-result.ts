import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolSchema, type IpamPool } from "./ipam-pool.js";

export type CreateIpamPoolResult = {
  ipamPool?: IpamPool;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIpamPoolResultSchema: Schema<CreateIpamPoolResult> = s.object<CreateIpamPoolResult>(
  {
    ipamPool: s.optional(s.lazy(() => ipamPoolSchema)),
    _keysMap: {
      ipamPool: "IpamPool",
    },
  },
  { additionalProperties: s.json() },
);
