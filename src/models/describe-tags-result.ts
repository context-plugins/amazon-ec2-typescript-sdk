import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagDescriptionSchema, type TagDescription } from "./tag-description.js";

export type DescribeTagsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The tags. */
  tags?: TagDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTagsResultSchema: Schema<DescribeTagsResult> = s.object<DescribeTagsResult>(
  {
    nextToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagDescriptionSchema))),
    _keysMap: {
      nextToken: "NextToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
