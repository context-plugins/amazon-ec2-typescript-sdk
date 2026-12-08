import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPasswordDataResult = {
  /** The ID of the Windows instance. */
  instanceId?: string;
  /** The time the data was last updated. */
  timestamp?: Date;
  /** The password of the instance. Returns an empty string if the password is not available. */
  passwordData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPasswordDataResultSchema: Schema<GetPasswordDataResult> = s.object<GetPasswordDataResult>(
  {
    instanceId: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    passwordData: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      timestamp: "Timestamp",
      passwordData: "PasswordData",
    },
  },
  { additionalProperties: s.json() },
);
