import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountVpcEncryptionControlSchema,
  type AccountVpcEncryptionControl,
} from "./account-vpc-encryption-control.js";

export type DescribeAccountVpcEncryptionControlResult = {
  accountVpcEncryptionControl?: AccountVpcEncryptionControl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountVpcEncryptionControlResultSchema: Schema<DescribeAccountVpcEncryptionControlResult> =
  s.object<DescribeAccountVpcEncryptionControlResult>(
    {
      accountVpcEncryptionControl: s.optional(s.lazy(() => accountVpcEncryptionControlSchema)),
      _keysMap: {
        accountVpcEncryptionControl: "AccountVpcEncryptionControl",
      },
    },
    { additionalProperties: s.json() },
  );
