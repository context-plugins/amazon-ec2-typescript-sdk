import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  iamInstanceProfileSpecificationSchema,
  type IamInstanceProfileSpecification,
} from "./iam-instance-profile-specification.js";

export type ActionAssociateIamInstanceProfileRequest = {
  /** @default "AssociateIamInstanceProfile" */
  action?: "AssociateIamInstanceProfile";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  iamInstanceProfile: IamInstanceProfileSpecification;
  /** The ID of the instance. */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateIamInstanceProfileRequestSchema: Schema<ActionAssociateIamInstanceProfileRequest> =
  s.object<ActionAssociateIamInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("AssociateIamInstanceProfile"), "AssociateIamInstanceProfile"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      iamInstanceProfile: iamInstanceProfileSpecificationSchema,
      instanceId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        iamInstanceProfile: "IamInstanceProfile",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
