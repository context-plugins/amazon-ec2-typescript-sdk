import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPolicyOrganizationTarget = {
  /**
   * The ID of the Amazon Web Services Organizations target. A target can be an individual Amazon
   * Web Services account or an entity within an Amazon Web Services Organization to which an IPAM
   * policy can be applied.
   */
  organizationTargetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPolicyOrganizationTargetSchema: Schema<IpamPolicyOrganizationTarget> =
  s.object<IpamPolicyOrganizationTarget>(
    {
      organizationTargetId: s.optional(s.string()),
      _keysMap: {
        organizationTargetId: "OrganizationTargetId",
      },
    },
    { additionalProperties: s.json() },
  );
