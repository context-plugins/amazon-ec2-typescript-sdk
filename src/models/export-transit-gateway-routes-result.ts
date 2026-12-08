import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportTransitGatewayRoutesResult = {
  /**
   * The URL of the exported file in Amazon S3. For example,
   * s3://bucket_name/VPCTransitGateway/TransitGatewayRouteTables/file_name.
   */
  s3Location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTransitGatewayRoutesResultSchema: Schema<ExportTransitGatewayRoutesResult> =
  s.object<ExportTransitGatewayRoutesResult>(
    {
      s3Location: s.optional(s.string()),
      _keysMap: {
        s3Location: "S3Location",
      },
    },
    { additionalProperties: s.json() },
  );
