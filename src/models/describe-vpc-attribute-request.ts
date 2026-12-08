import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeEnableDnsSupportSchema,
  type AttributeEnableDnsSupport,
} from "./attribute-enable-dns-support.js";

export type DescribeVpcAttributeRequest = {
  /** The VPC attribute. */
  attribute: AttributeEnableDnsSupport;
  /** The ID of the VPC. */
  vpcId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcAttributeRequestSchema: Schema<DescribeVpcAttributeRequest> =
  s.object<DescribeVpcAttributeRequest>(
    {
      attribute: attributeEnableDnsSupportSchema,
      vpcId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        attribute: "Attribute",
        vpcId: "VpcId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
