import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateIamInstanceProfileSpecificationRequest = {
  /** The Amazon Resource Name (ARN) of the instance profile. */
  arn?: string;
  /** The name of the instance profile. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateIamInstanceProfileSpecificationRequestSchema: Schema<LaunchTemplateIamInstanceProfileSpecificationRequest> =
  s.object<LaunchTemplateIamInstanceProfileSpecificationRequest>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
