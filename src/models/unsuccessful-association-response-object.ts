import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnsuccessfulAssociationResponseObject = {
  /** The ID of the application status check. */
  applicationStatusCheckId?: string;
  /** The type of association. Valid values: EC2TAG and INSTANCE_ID. */
  associationType?: string;
  /**
   * The association value. For EC2TAG, the value is formatted as key=value. For INSTANCE_ID, the
   * value is the instance ID.
   */
  associationValue?: string;
  /** The reason the association failed. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsuccessfulAssociationResponseObjectSchema: Schema<UnsuccessfulAssociationResponseObject> =
  s.object<UnsuccessfulAssociationResponseObject>(
    {
      applicationStatusCheckId: s.optional(s.string()),
      associationType: s.optional(s.string()),
      associationValue: s.optional(s.string()),
      reason: s.optional(s.string()),
      _keysMap: {
        applicationStatusCheckId: "ApplicationStatusCheckId",
        associationType: "AssociationType",
        associationValue: "AssociationValue",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
