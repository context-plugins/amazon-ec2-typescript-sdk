import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateIamInstanceProfileRequest = {
  /** @default "DisassociateIamInstanceProfile" */
  action?: "DisassociateIamInstanceProfile";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the IAM instance profile association. */
  associationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisassociateIamInstanceProfileRequestSchema: Schema<ActionDisassociateIamInstanceProfileRequest> =
  s.object<ActionDisassociateIamInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("DisassociateIamInstanceProfile"), "DisassociateIamInstanceProfile"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      associationId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
