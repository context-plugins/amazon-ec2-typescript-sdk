import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPolicySchema, type IpamPolicy } from "./ipam-policy.js";

export type DeleteIpamPolicyResult = {
  ipamPolicy?: IpamPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamPolicyResultSchema: Schema<DeleteIpamPolicyResult> = s.object<DeleteIpamPolicyResult>(
  {
    ipamPolicy: s.optional(s.lazy(() => ipamPolicySchema)),
    _keysMap: {
      ipamPolicy: "IpamPolicy",
    },
  },
  { additionalProperties: s.json() },
);
