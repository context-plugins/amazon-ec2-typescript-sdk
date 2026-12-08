import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveIpamOrganizationalUnitExclusion = {
  /**
   * An Amazon Web Services Organizations entity path. Build the path for the OU(s) using Amazon Web
   * Services Organizations IDs separated by a /. Include all child OUs by ending the path with /*.
   * Example 1 Path to a child OU:
   * o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-ghi0-awsccccc/ou-jkl0-awsddddd/ In this example,
   * o-a1b2c3d4e5 is the organization ID, r-f6g7h8i9j0example is the root ID , ou-ghi0-awsccccc is
   * an OU ID, and ou-jkl0-awsddddd is a child OU ID. IPAM will not manage the IP addresses in
   * accounts in the child OU. Example 2 Path where all child OUs will be part of the exclusion:
   * o-a1b2c3d4e5/r-f6g
   */
  organizationsEntityPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeIpamOrganizationalUnitExclusionSchema: Schema<RemoveIpamOrganizationalUnitExclusion> =
  s.object<RemoveIpamOrganizationalUnitExclusion>(
    {
      organizationsEntityPath: s.optional(s.string()),
      _keysMap: {
        organizationsEntityPath: "OrganizationsEntityPath",
      },
    },
    { additionalProperties: s.json() },
  );
