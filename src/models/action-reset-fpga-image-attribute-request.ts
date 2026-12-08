import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeWithoutDescriptionSchema,
  type AttributeWithoutDescription,
} from "./attribute-without-description.js";

export type ActionResetFpgaImageAttributeRequest = {
  /** @default "ResetFpgaImageAttribute" */
  action?: "ResetFpgaImageAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the AFI. */
  fpgaImageId: string;
  /** The attribute. */
  attribute?: AttributeWithoutDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetFpgaImageAttributeRequestSchema: Schema<ActionResetFpgaImageAttributeRequest> =
  s.object<ActionResetFpgaImageAttributeRequest>(
    {
      action: s.defaulted(s.literal("ResetFpgaImageAttribute"), "ResetFpgaImageAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      fpgaImageId: s.string(),
      attribute: s.optional(s.lazy(() => attributeWithoutDescriptionSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        fpgaImageId: "FpgaImageId",
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
