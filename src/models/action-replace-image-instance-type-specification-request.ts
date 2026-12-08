import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceTypeSpecificationRequestSchema,
  type InstanceTypeSpecificationRequest,
} from "./instance-type-specification-request.js";

export type ActionReplaceImageInstanceTypeSpecificationRequest = {
  /** @default "ReplaceImageInstanceTypeSpecification" */
  action?: "ReplaceImageInstanceTypeSpecification";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the AMI. */
  imageId: string;
  instanceTypeSpecification?: InstanceTypeSpecificationRequest;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReplaceImageInstanceTypeSpecificationRequestSchema: Schema<ActionReplaceImageInstanceTypeSpecificationRequest> =
  s.object<ActionReplaceImageInstanceTypeSpecificationRequest>(
    {
      action: s.defaulted(
        s.literal("ReplaceImageInstanceTypeSpecification"),
        "ReplaceImageInstanceTypeSpecification",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      instanceTypeSpecification: s.optional(s.lazy(() => instanceTypeSpecificationRequestSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        instanceTypeSpecification: "InstanceTypeSpecification",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
