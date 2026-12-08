import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeVariantGvfcucSchema, type AttributeVariantGvfcuc } from "./attribute-variant-gvfcuc.js";

export type ResetInstanceAttributeRequest = {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance. */
  instanceId: string;
  /**
   * The attribute to reset. You can only reset the following attributes: kernel | ramdisk |
   * sourceDestCheck.
   */
  attribute: AttributeVariantGvfcuc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetInstanceAttributeRequestSchema: Schema<ResetInstanceAttributeRequest> =
  s.object<ResetInstanceAttributeRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      attribute: attributeVariantGvfcucSchema,
      _keysMap: {
        dryRun: "DryRun",
        instanceId: "InstanceId",
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
