import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeAmazonElasticComputeCloudImageAttributeApiSchema,
  type AttributeAmazonElasticComputeCloudImageAttributeApi,
} from "./attribute-amazon-elastic-compute-cloud-image-attribute-api.js";

export type DescribeImageAttributeRequest = {
  /**
   * The AMI attribute. Note: The blockDeviceMapping attribute is deprecated. Using this attribute
   * returns the Client.AuthFailure error. To get information about the block device mappings for an
   * AMI, describe the image instead.
   */
  attribute: AttributeAmazonElasticComputeCloudImageAttributeApi;
  /** The ID of the AMI. */
  imageId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageAttributeRequestSchema: Schema<DescribeImageAttributeRequest> =
  s.object<DescribeImageAttributeRequest>(
    {
      attribute: attributeAmazonElasticComputeCloudImageAttributeApiSchema,
      imageId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        attribute: "Attribute",
        imageId: "ImageId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
