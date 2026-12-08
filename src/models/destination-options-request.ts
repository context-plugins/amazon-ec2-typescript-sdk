import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileFormatSchema, type FileFormat } from "./file-format.js";

export type DestinationOptionsRequest = {
  /** The format for the flow log. The default is plain-text. */
  fileFormat?: FileFormat;
  /**
   * Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. The
   * default is false.
   */
  hiveCompatiblePartitions?: boolean;
  /**
   * Indicates whether to partition the flow log per hour. This reduces the cost and response time
   * for queries. The default is false.
   */
  perHourPartition?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationOptionsRequestSchema: Schema<DestinationOptionsRequest> =
  s.object<DestinationOptionsRequest>(
    {
      fileFormat: s.optional(s.lazy(() => fileFormatSchema)),
      hiveCompatiblePartitions: s.optional(s.boolean()),
      perHourPartition: s.optional(s.boolean()),
      _keysMap: {
        fileFormat: "FileFormat",
        hiveCompatiblePartitions: "HiveCompatiblePartitions",
        perHourPartition: "PerHourPartition",
      },
    },
    { additionalProperties: s.json() },
  );
