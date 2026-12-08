import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeAutoEnableIoSchema, type AttributeAutoEnableIo } from "./attribute-auto-enable-io.js";

export type ActionDescribeVolumeAttributeRequest = {
  /** @default "DescribeVolumeAttribute" */
  action?: "DescribeVolumeAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDescribeVolumeAttributeRequestSchema: Schema<ActionDescribeVolumeAttributeRequest> =
  s.object<ActionDescribeVolumeAttributeRequest>(
    {
      action: s.defaulted(s.literal("DescribeVolumeAttribute"), "DescribeVolumeAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      attribute: attributeAutoEnableIoSchema,
      volumeId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        attribute: "Attribute",
        volumeId: "VolumeId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
