import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipamPolicyOrganizationTargetSchema,
  type IpamPolicyOrganizationTarget,
} from "./ipam-policy-organization-target.js";

export type GetIpamPolicyOrganizationTargetsResult = {
  /**
   * The IDs of the Amazon Web Services Organizations targets. A target can be an individual Amazon
   * Web Services account or an entity within an Amazon Web Services Organization to which an IPAM
   * policy can be applied.
   */
  organizationTargets?: IpamPolicyOrganizationTarget[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIpamPolicyOrganizationTargetsResultSchema: Schema<GetIpamPolicyOrganizationTargetsResult> =
  s.object<GetIpamPolicyOrganizationTargetsResult>(
    {
      organizationTargets: s.optional(s.array(s.lazy(() => ipamPolicyOrganizationTargetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        organizationTargets: "OrganizationTargets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
