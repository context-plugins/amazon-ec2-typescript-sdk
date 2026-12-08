import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupReferenceSchema, type SecurityGroupReference } from "./security-group-reference.js";

export type DescribeSecurityGroupReferencesResult = {
  /** Information about the VPCs with the referencing security groups. */
  securityGroupReferenceSet?: SecurityGroupReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityGroupReferencesResultSchema: Schema<DescribeSecurityGroupReferencesResult> =
  s.object<DescribeSecurityGroupReferencesResult>(
    {
      securityGroupReferenceSet: s.optional(s.array(s.lazy(() => securityGroupReferenceSchema))),
      _keysMap: {
        securityGroupReferenceSet: "SecurityGroupReferenceSet",
      },
    },
    { additionalProperties: s.json() },
  );
