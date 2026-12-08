import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkAclSchema, type NetworkAcl } from "./network-acl.js";

export type CreateNetworkAclResult = {
  networkAcl?: NetworkAcl;
  /**
   * Unique, case-sensitive identifier to ensure the idempotency of the request. Only returned if a
   * client token was provided in the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkAclResultSchema: Schema<CreateNetworkAclResult> = s.object<CreateNetworkAclResult>(
  {
    networkAcl: s.optional(s.lazy(() => networkAclSchema)),
    clientToken: s.optional(s.string()),
    _keysMap: {
      networkAcl: "NetworkAcl",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
