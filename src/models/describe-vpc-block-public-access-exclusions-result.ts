import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcBlockPublicAccessExclusionSchema,
  type VpcBlockPublicAccessExclusion,
} from "./vpc-block-public-access-exclusion.js";

export type DescribeVpcBlockPublicAccessExclusionsResult = {
  /** Details related to the exclusions. */
  vpcBlockPublicAccessExclusions?: VpcBlockPublicAccessExclusion[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcBlockPublicAccessExclusionsResultSchema: Schema<DescribeVpcBlockPublicAccessExclusionsResult> =
  s.object<DescribeVpcBlockPublicAccessExclusionsResult>(
    {
      vpcBlockPublicAccessExclusions: s.optional(s.array(s.lazy(() => vpcBlockPublicAccessExclusionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpcBlockPublicAccessExclusions: "VpcBlockPublicAccessExclusions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
