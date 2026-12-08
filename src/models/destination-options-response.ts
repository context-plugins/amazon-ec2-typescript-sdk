import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileFormatDestinationOptionsResponseSchema,
  type FileFormatDestinationOptionsResponse,
} from "./file-format-destination-options-response.js";

export type DestinationOptionsResponse = {
  /** The format for the flow log. */
  fileFormat?: FileFormatDestinationOptionsResponse;
  /** Indicates whether to use Hive-compatible prefixes for flow logs stored in Amazon S3. */
  hiveCompatiblePartitions?: boolean;
  /** Indicates whether to partition the flow log per hour. */
  perHourPartition?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationOptionsResponseSchema: Schema<DestinationOptionsResponse> =
  s.object<DestinationOptionsResponse>(
    {
      fileFormat: s.optional(s.lazy(() => fileFormatDestinationOptionsResponseSchema)),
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
