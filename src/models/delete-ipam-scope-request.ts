import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIpamScopeRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the scope to delete. */
  ipamScopeId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamScopeRequestSchema: Schema<DeleteIpamScopeRequest> = s.object<DeleteIpamScopeRequest>(
  {
    dryRun: s.optional(s.boolean()),
    ipamScopeId: s.string(),
    _keysMap: {
      dryRun: "DryRun",
      ipamScopeId: "IpamScopeId",
    },
  },
  { additionalProperties: s.json() },
);
