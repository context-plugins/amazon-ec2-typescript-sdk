import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";

export type AssociateIamInstanceProfileRequest = {
  iamInstanceProfile: IamInstanceProfileSpecification;
  /** The ID of the instance. */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateIamInstanceProfileRequestSchema: Schema<AssociateIamInstanceProfileRequest> =
  s.object<AssociateIamInstanceProfileRequest>(
    {
      iamInstanceProfile: iamInstanceProfileSpecificationSchema,
      instanceId: s.string(),
      _keysMap: {
        iamInstanceProfile: "IamInstanceProfile",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
