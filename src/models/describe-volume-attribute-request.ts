import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeAutoEnableIoSchema, type AttributeAutoEnableIo } from "./attribute-auto-enable-io.js";

export type DescribeVolumeAttributeRequest = {
  /** The attribute of the volume. This parameter is required. */
  attribute: AttributeAutoEnableIo;
  /** The ID of the volume. */
  volumeId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVolumeAttributeRequestSchema: Schema<DescribeVolumeAttributeRequest> =
  s.object<DescribeVolumeAttributeRequest>(
    {
      attribute: attributeAutoEnableIoSchema,
      volumeId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        attribute: "Attribute",
        volumeId: "VolumeId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
