import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributeWithoutDescriptionSchema,
  type AttributeWithoutDescription,
} from "./attribute-without-description.js";

export type ResetFpgaImageAttributeRequest = {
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

export const resetFpgaImageAttributeRequestSchema: Schema<ResetFpgaImageAttributeRequest> =
  s.object<ResetFpgaImageAttributeRequest>(
    {
      dryRun: s.optional(s.boolean()),
      fpgaImageId: s.string(),
      attribute: s.optional(s.lazy(() => attributeWithoutDescriptionSchema)),
      _keysMap: {
        dryRun: "DryRun",
        fpgaImageId: "FpgaImageId",
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
