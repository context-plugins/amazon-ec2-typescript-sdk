import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staleSecurityGroupSchema, type StaleSecurityGroup } from "./stale-security-group.js";

export type DescribeStaleSecurityGroupsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the stale security groups. */
  staleSecurityGroupSet?: StaleSecurityGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStaleSecurityGroupsResultSchema: Schema<DescribeStaleSecurityGroupsResult> =
  s.object<DescribeStaleSecurityGroupsResult>(
    {
      nextToken: s.optional(s.string()),
      staleSecurityGroupSet: s.optional(s.array(s.lazy(() => staleSecurityGroupSchema))),
      _keysMap: {
        nextToken: "NextToken",
        staleSecurityGroupSet: "StaleSecurityGroupSet",
      },
    },
    { additionalProperties: s.json() },
  );
