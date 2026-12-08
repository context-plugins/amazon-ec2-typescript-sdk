import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partitionLoadFrequencySchema, type PartitionLoadFrequency } from "./partition-load-frequency.js";

export type AthenaIntegration = {
  /** The location in Amazon S3 to store the generated CloudFormation template. */
  integrationResultS3DestinationArn: string;
  /** The schedule for adding new partitions to the table. */
  partitionLoadFrequency: PartitionLoadFrequency;
  /** The start date for the partition. */
  partitionStartDate?: Date;
  /** The end date for the partition. */
  partitionEndDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athenaIntegrationSchema: Schema<AthenaIntegration> = s.object<AthenaIntegration>(
  {
    integrationResultS3DestinationArn: s.string(),
    partitionLoadFrequency: partitionLoadFrequencySchema,
    partitionStartDate: s.optional(s.dateTime()),
    partitionEndDate: s.optional(s.dateTime()),
    _keysMap: {
      integrationResultS3DestinationArn: "IntegrationResultS3DestinationArn",
      partitionLoadFrequency: "PartitionLoadFrequency",
      partitionStartDate: "PartitionStartDate",
      partitionEndDate: "PartitionEndDate",
    },
  },
  { additionalProperties: s.json() },
);
