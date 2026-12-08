import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifiedAccessGroupSchema, type VerifiedAccessGroup } from "./verified-access-group.js";

export type DescribeVerifiedAccessGroupsResult = {
  /** Details about the Verified Access groups. */
  verifiedAccessGroups?: VerifiedAccessGroup[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVerifiedAccessGroupsResultSchema: Schema<DescribeVerifiedAccessGroupsResult> =
  s.object<DescribeVerifiedAccessGroupsResult>(
    {
      verifiedAccessGroups: s.optional(s.array(s.lazy(() => verifiedAccessGroupSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        verifiedAccessGroups: "VerifiedAccessGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
