import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcBlockPublicAccessOptionsSchema,
  type VpcBlockPublicAccessOptions,
} from "./vpc-block-public-access-options.js";

export type ModifyVpcBlockPublicAccessOptionsResult = {
  vpcBlockPublicAccessOptions?: VpcBlockPublicAccessOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpcBlockPublicAccessOptionsResultSchema: Schema<ModifyVpcBlockPublicAccessOptionsResult> =
  s.object<ModifyVpcBlockPublicAccessOptionsResult>(
    {
      vpcBlockPublicAccessOptions: s.optional(s.lazy(() => vpcBlockPublicAccessOptionsSchema)),
      _keysMap: {
        vpcBlockPublicAccessOptions: "VpcBlockPublicAccessOptions",
      },
    },
    { additionalProperties: s.json() },
  );
