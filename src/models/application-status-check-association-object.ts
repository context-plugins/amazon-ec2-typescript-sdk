import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationTypeSchema, type AssociationType } from "./association-type.js";

export type ApplicationStatusCheckAssociationObject = {
  /** The ID of the application status check. */
  applicationStatusCheckId?: string;
  /**
   * The type of target that the application status check is associated with. Possible values: tag –
   * The check applies to current and future instances with a matching tag key-value pair.
   * instance-id – The check applies to a specific instance.
   */
  associationType?: AssociationType;
  /**
   * The key for the association. This value is present only for tag-based associations, where it
   * contains the tag key. For instance-based associations, this value is absent.
   */
  key?: string;
  /**
   * The value for the association target. For tag-based associations, this is the tag value. For
   * instance-based associations, this is the instance ID (for example, i-0123456789abcdef0).
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusCheckAssociationObjectSchema: Schema<ApplicationStatusCheckAssociationObject> =
  s.object<ApplicationStatusCheckAssociationObject>(
    {
      applicationStatusCheckId: s.optional(s.string()),
      associationType: s.optional(s.lazy(() => associationTypeSchema)),
      key: s.optional(s.string()),
      value: s.optional(s.string()),
      _keysMap: {
        applicationStatusCheckId: "ApplicationStatusCheckId",
        associationType: "AssociationType",
        key: "Key",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
