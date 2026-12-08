import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamScopeSchema, type IpamScope } from "./ipam-scope.js";

export type DeleteIpamScopeResult = {
  ipamScope?: IpamScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamScopeResultSchema: Schema<DeleteIpamScopeResult> = s.object<DeleteIpamScopeResult>(
  {
    ipamScope: s.optional(s.lazy(() => ipamScopeSchema)),
    _keysMap: {
      ipamScope: "IpamScope",
    },
  },
  { additionalProperties: s.json() },
);
