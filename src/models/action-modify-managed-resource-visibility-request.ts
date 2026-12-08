import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  defaultVisibilityVariantCagarySchema,
  type DefaultVisibilityVariantCagary,
} from "./default-visibility-variant-cagary.js";

export type ActionModifyManagedResourceVisibilityRequest = {
  /** @default "ModifyManagedResourceVisibility" */
  action?: "ModifyManagedResourceVisibility";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The default visibility setting for managed resources. Valid values: hidden | visible. */
  defaultVisibility: DefaultVisibilityVariantCagary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyManagedResourceVisibilityRequestSchema: Schema<ActionModifyManagedResourceVisibilityRequest> =
  s.object<ActionModifyManagedResourceVisibilityRequest>(
    {
      action: s.defaulted(s.literal("ModifyManagedResourceVisibility"), "ModifyManagedResourceVisibility"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      defaultVisibility: defaultVisibilityVariantCagarySchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        defaultVisibility: "DefaultVisibility",
      },
    },
    { additionalProperties: s.json() },
  );
