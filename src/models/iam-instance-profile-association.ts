import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamInstanceProfileSchema, type IamInstanceProfile } from "./iam-instance-profile.js";
import { stateAssociatingSchema, type StateAssociating } from "./state-associating.js";

export type IamInstanceProfileAssociation = {
  /** The ID of the association. */
  associationId?: string;
  /** The ID of the instance. */
  instanceId?: string;
  iamInstanceProfile?: IamInstanceProfile;
  /** The state of the association. */
  state?: StateAssociating;
  /** The time the IAM instance profile was associated with the instance. */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamInstanceProfileAssociationSchema: Schema<IamInstanceProfileAssociation> =
  s.object<IamInstanceProfileAssociation>(
    {
      associationId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      iamInstanceProfile: s.optional(s.lazy(() => iamInstanceProfileSchema)),
      state: s.optional(s.lazy(() => stateAssociatingSchema)),
      timestamp: s.optional(s.dateTime()),
      _keysMap: {
        associationId: "AssociationId",
        instanceId: "InstanceId",
        iamInstanceProfile: "IamInstanceProfile",
        state: "State",
        timestamp: "Timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
