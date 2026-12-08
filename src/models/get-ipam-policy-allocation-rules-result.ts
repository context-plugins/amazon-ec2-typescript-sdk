import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPolicyDocumentSchema, type IpamPolicyDocument } from "./ipam-policy-document.js";

export type GetIpamPolicyAllocationRulesResult = {
  /**
   * The IPAM policy documents containing the allocation rules. Allocation rules are optional
   * configurations within an IPAM policy that map Amazon Web Services resource types to specific
   * IPAM pools. If no rules are defined, the resource types default to using Amazon-provided IP
   * addresses.
   */
  ipamPolicyDocuments?: IpamPolicyDocument[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamPolicyAllocationRulesResultSchema: Schema<GetIpamPolicyAllocationRulesResult> =
  s.object<GetIpamPolicyAllocationRulesResult>(
    {
      ipamPolicyDocuments: s.optional(s.array(s.lazy(() => ipamPolicyDocumentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamPolicyDocuments: "IpamPolicyDocuments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
