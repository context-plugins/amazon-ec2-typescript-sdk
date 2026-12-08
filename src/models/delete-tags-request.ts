import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type DeleteTagsRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The IDs of the resources, separated by spaces. Constraints: Up to 1000 resource IDs. We
   * recommend breaking up this request into smaller batches.
   */
  resources: string[];
  /**
   * The tags to delete. Specify a tag key and an optional tag value to delete specific tags. If you
   * specify a tag key without a tag value, we delete any tag with this key regardless of its value.
   * If you specify a tag key with an empty string as the tag value, we delete the tag only if its
   * value is an empty string. If you omit this parameter, we delete all user-defined tags for the
   * specified resources. We do not delete Amazon Web Services-generated tags (tags that have the
   * aws: prefix). Constraints: Up to 1000 tags.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTagsRequestSchema: Schema<DeleteTagsRequest> = s.object<DeleteTagsRequest>(
  {
    dryRun: s.optional(s.boolean()),
    resources: s.array(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      dryRun: "DryRun",
      resources: "Resources",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
