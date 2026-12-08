import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcClassicLinkSchema, type VpcClassicLink } from "./vpc-classic-link.js";

export type DescribeVpcClassicLinkResult = {
  /** The ClassicLink status of the VPCs. */
  vpcs?: VpcClassicLink[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcClassicLinkResultSchema: Schema<DescribeVpcClassicLinkResult> =
  s.object<DescribeVpcClassicLinkResult>(
    {
      vpcs: s.optional(s.array(s.lazy(() => vpcClassicLinkSchema))),
      _keysMap: {
        vpcs: "Vpcs",
      },
    },
    { additionalProperties: s.json() },
  );
