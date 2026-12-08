import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamInstanceProfileAssociationSchema,
  type IamInstanceProfileAssociation,
} from "./iam-instance-profile-association.js";

export type ReplaceIamInstanceProfileAssociationResult = {
  iamInstanceProfileAssociation?: IamInstanceProfileAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceIamInstanceProfileAssociationResultSchema: Schema<ReplaceIamInstanceProfileAssociationResult> =
  s.object<ReplaceIamInstanceProfileAssociationResult>(
    {
      iamInstanceProfileAssociation: s.optional(s.lazy(() => iamInstanceProfileAssociationSchema)),
      _keysMap: {
        iamInstanceProfileAssociation: "IamInstanceProfileAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
