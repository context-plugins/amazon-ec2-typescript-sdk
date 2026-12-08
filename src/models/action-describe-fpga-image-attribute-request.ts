import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type ActionDescribeFpgaImageAttributeRequest = {
  /** @default "DescribeFpgaImageAttribute" */
  action?: "DescribeFpgaImageAttribute";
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
  /** The AFI attribute. */
  attribute: Attribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeFpgaImageAttributeRequestSchema: Schema<ActionDescribeFpgaImageAttributeRequest> =
  s.object<ActionDescribeFpgaImageAttributeRequest>(
    {
      action: s.defaulted(s.literal("DescribeFpgaImageAttribute"), "DescribeFpgaImageAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      fpgaImageId: s.string(),
      attribute: attributeSchema,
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
