import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIamInstanceProfileAssociationsRequest = {
  /** @default "DescribeIamInstanceProfileAssociations" */
  action?: "DescribeIamInstanceProfileAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IAM instance profile associations. */
  associationIds?: string[];
  /**
   * The filters. instance-id - The ID of the instance. state - The state of the association
   * (associating | associated | disassociating).
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIamInstanceProfileAssociationsRequestSchema: Schema<ActionDescribeIamInstanceProfileAssociationsRequest> =
  s.object<ActionDescribeIamInstanceProfileAssociationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeIamInstanceProfileAssociations"),
        "DescribeIamInstanceProfileAssociations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      associationIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        associationIds: "AssociationIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
