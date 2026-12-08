import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";

export type ActionReplaceIamInstanceProfileAssociationRequest = {
  /** @default "ReplaceIamInstanceProfileAssociation" */
  action?: "ReplaceIamInstanceProfileAssociation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  iamInstanceProfile: IamInstanceProfileSpecification;
  /** The ID of the existing IAM instance profile association. */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReplaceIamInstanceProfileAssociationRequestSchema: Schema<ActionReplaceIamInstanceProfileAssociationRequest> =
  s.object<ActionReplaceIamInstanceProfileAssociationRequest>(
    {
      action: s.defaulted(
        s.literal("ReplaceIamInstanceProfileAssociation"),
        "ReplaceIamInstanceProfileAssociation",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      iamInstanceProfile: iamInstanceProfileSpecificationSchema,
      associationId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        iamInstanceProfile: "IamInstanceProfile",
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
