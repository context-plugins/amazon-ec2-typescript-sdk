import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcEncryptionNonCompliantResource = {
  /** The ID of the non-compliant resource. */
  id?: string;
  /** The type of the non-compliant resource. */
  type?: string;
  /** A description of the non-compliant resource. */
  description?: string;
  /** Indicates whether the resource can be excluded from encryption enforcement. */
  isExcludable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEncryptionNonCompliantResourceSchema: Schema<VpcEncryptionNonCompliantResource> =
  s.object<VpcEncryptionNonCompliantResource>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.string()),
      description: s.optional(s.string()),
      isExcludable: s.optional(s.boolean()),
      _keysMap: {
        id: "Id",
        type: "Type",
        description: "Description",
        isExcludable: "IsExcludable",
      },
    },
    { additionalProperties: s.json() },
  );
