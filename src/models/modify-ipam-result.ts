import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamSchema, type Ipam } from "./ipam.js";

export type ModifyIpamResult = {
  ipam?: Ipam;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpamResultSchema: Schema<ModifyIpamResult> = s.object<ModifyIpamResult>(
  {
    ipam: s.optional(s.lazy(() => ipamSchema)),
    _keysMap: {
      ipam: "Ipam",
    },
  },
  { additionalProperties: s.json() },
);
