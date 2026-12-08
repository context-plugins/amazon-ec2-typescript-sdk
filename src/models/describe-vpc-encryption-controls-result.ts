import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEncryptionControlSchema, type VpcEncryptionControl } from "./vpc-encryption-control.js";

export type DescribeVpcEncryptionControlsResult = {
  /** Information about the VPC Encryption Control configurations. */
  vpcEncryptionControls?: VpcEncryptionControl[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEncryptionControlsResultSchema: Schema<DescribeVpcEncryptionControlsResult> =
  s.object<DescribeVpcEncryptionControlsResult>(
    {
      vpcEncryptionControls: s.optional(s.array(s.lazy(() => vpcEncryptionControlSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpcEncryptionControls: "VpcEncryptionControls",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
