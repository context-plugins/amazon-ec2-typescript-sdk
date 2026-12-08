import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEncryptionControlSchema, type VpcEncryptionControl } from "./vpc-encryption-control.js";

export type ModifyVpcEncryptionControlResult = {
  vpcEncryptionControl?: VpcEncryptionControl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcEncryptionControlResultSchema: Schema<ModifyVpcEncryptionControlResult> =
  s.object<ModifyVpcEncryptionControlResult>(
    {
      vpcEncryptionControl: s.optional(s.lazy(() => vpcEncryptionControlSchema)),
      _keysMap: {
        vpcEncryptionControl: "VpcEncryptionControl",
      },
    },
    { additionalProperties: s.json() },
  );
