import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamInstanceProfileAssociationSchema,
  type IamInstanceProfileAssociation,
} from "./iam-instance-profile-association.js";

export type DescribeIamInstanceProfileAssociationsResult = {
  /** Information about the IAM instance profile associations. */
  iamInstanceProfileAssociations?: IamInstanceProfileAssociation[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIamInstanceProfileAssociationsResultSchema: Schema<DescribeIamInstanceProfileAssociationsResult> =
  s.object<DescribeIamInstanceProfileAssociationsResult>(
    {
      iamInstanceProfileAssociations: s.optional(s.array(s.lazy(() => iamInstanceProfileAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        iamInstanceProfileAssociations: "IamInstanceProfileAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
