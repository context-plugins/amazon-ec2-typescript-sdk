import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";

export type ReplaceIamInstanceProfileAssociationRequest = {
  iamInstanceProfile: IamInstanceProfileSpecification;
  /** The ID of the existing IAM instance profile association. */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceIamInstanceProfileAssociationRequestSchema: Schema<ReplaceIamInstanceProfileAssociationRequest> =
  s.object<ReplaceIamInstanceProfileAssociationRequest>(
    {
      iamInstanceProfile: iamInstanceProfileSpecificationSchema,
      associationId: s.string(),
      _keysMap: {
        iamInstanceProfile: "IamInstanceProfile",
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
