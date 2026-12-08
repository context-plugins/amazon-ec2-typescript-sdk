import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationStatusCheckAssociationObjectSchema,
  type ApplicationStatusCheckAssociationObject,
} from "./application-status-check-association-object.js";
import { tagSchema, type Tag } from "./tag.js";

export type DescribeApplicationStatusCheckAssociationsResult = {
  /** The associations for the specified application status checks. */
  associations?: ApplicationStatusCheckAssociationObject[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The tags associated with the application status checks. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicationStatusCheckAssociationsResultSchema: Schema<DescribeApplicationStatusCheckAssociationsResult> =
  s.object<DescribeApplicationStatusCheckAssociationsResult>(
    {
      associations: s.optional(s.array(s.lazy(() => applicationStatusCheckAssociationObjectSchema))),
      nextToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        associations: "Associations",
        nextToken: "NextToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
