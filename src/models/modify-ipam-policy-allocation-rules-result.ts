import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPolicyDocumentSchema, type IpamPolicyDocument } from "./ipam-policy-document.js";

export type ModifyIpamPolicyAllocationRulesResult = {
  ipamPolicyDocument?: IpamPolicyDocument;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpamPolicyAllocationRulesResultSchema: Schema<ModifyIpamPolicyAllocationRulesResult> =
  s.object<ModifyIpamPolicyAllocationRulesResult>(
    {
      ipamPolicyDocument: s.optional(s.lazy(() => ipamPolicyDocumentSchema)),
      _keysMap: {
        ipamPolicyDocument: "IpamPolicyDocument",
      },
    },
    { additionalProperties: s.json() },
  );
