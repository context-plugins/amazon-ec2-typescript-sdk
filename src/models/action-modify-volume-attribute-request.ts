import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeBooleanValueSchema, type AttributeBooleanValue } from "./attribute-boolean-value.js";

export type ActionModifyVolumeAttributeRequest = {
  /** @default "ModifyVolumeAttribute" */
  action?: "ModifyVolumeAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  autoEnableIo?: AttributeBooleanValue;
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

export const actionModifyVolumeAttributeRequestSchema: Schema<ActionModifyVolumeAttributeRequest> =
  s.object<ActionModifyVolumeAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyVolumeAttribute"), "ModifyVolumeAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      autoEnableIo: s.optional(s.lazy(() => attributeBooleanValueSchema)),
      volumeId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoEnableIo: "AutoEnableIO",
        volumeId: "VolumeId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
