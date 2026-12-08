import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ObjectTag = {
  /**
   * The key of the tag. Constraints: Tag keys are case-sensitive and can be up to 128 Unicode
   * characters in length. May not begin with aws:.
   */
  key?: string;
  /**
   * The value of the tag. Constraints: Tag values are case-sensitive and can be up to 256 Unicode
   * characters in length.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ObjectTagSchema: Schema<S3ObjectTag> = s.object<S3ObjectTag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
