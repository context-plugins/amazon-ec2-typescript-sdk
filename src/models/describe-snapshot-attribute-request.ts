import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeAmazonElasticComputeCloudSnapshotAttributeApiSchema,
  type AttributeAmazonElasticComputeCloudSnapshotAttributeApi,
} from "./attribute-amazon-elastic-compute-cloud-snapshot-attribute-api.js";

export type DescribeSnapshotAttributeRequest = {
  /** The snapshot attribute you would like to view. */
  attribute: AttributeAmazonElasticComputeCloudSnapshotAttributeApi;
  /** The ID of the EBS snapshot. */
  snapshotId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSnapshotAttributeRequestSchema: Schema<DescribeSnapshotAttributeRequest> =
  s.object<DescribeSnapshotAttributeRequest>(
    {
      attribute: attributeAmazonElasticComputeCloudSnapshotAttributeApiSchema,
      snapshotId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        attribute: "Attribute",
        snapshotId: "SnapshotId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
