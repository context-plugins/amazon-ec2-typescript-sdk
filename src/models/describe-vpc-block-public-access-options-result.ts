import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcBlockPublicAccessOptionsSchema,
  type VpcBlockPublicAccessOptions,
} from "./vpc-block-public-access-options.js";

export type DescribeVpcBlockPublicAccessOptionsResult = {
  vpcBlockPublicAccessOptions?: VpcBlockPublicAccessOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcBlockPublicAccessOptionsResultSchema: Schema<DescribeVpcBlockPublicAccessOptionsResult> =
  s.object<DescribeVpcBlockPublicAccessOptionsResult>(
    {
      vpcBlockPublicAccessOptions: s.optional(s.lazy(() => vpcBlockPublicAccessOptionsSchema)),
      _keysMap: {
        vpcBlockPublicAccessOptions: "VpcBlockPublicAccessOptions",
      },
    },
    { additionalProperties: s.json() },
  );
