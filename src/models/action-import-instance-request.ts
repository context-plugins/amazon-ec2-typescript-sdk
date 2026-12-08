import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskImageSchema, type DiskImage } from "./disk-image.js";
import {
  importInstanceLaunchSpecificationSchema,
  type ImportInstanceLaunchSpecification,
} from "./import-instance-launch-specification.js";

export type ActionImportInstanceRequest = {
  /** @default "ImportInstance" */
  action?: "ImportInstance";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** A description for the instance being imported. */
  description?: string;
  launchSpecification?: ImportInstanceLaunchSpecification;
  /** The disk image. */
  diskImages?: DiskImage[];
  /** The instance operating system. @default "Windows" */
  platform?: "Windows";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionImportInstanceRequestSchema: Schema<ActionImportInstanceRequest> =
  s.object<ActionImportInstanceRequest>(
    {
      action: s.defaulted(s.literal("ImportInstance"), "ImportInstance"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      description: s.optional(s.string()),
      launchSpecification: s.optional(s.lazy(() => importInstanceLaunchSpecificationSchema)),
      diskImages: s.optional(s.array(s.lazy(() => diskImageSchema))),
      platform: s.defaulted(s.literal("Windows"), "Windows"),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        description: "Description",
        launchSpecification: "LaunchSpecification",
        diskImages: "DiskImages",
        platform: "Platform",
      },
    },
    { additionalProperties: s.json() },
  );
