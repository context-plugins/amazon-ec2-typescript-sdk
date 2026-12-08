import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionConfirmProductInstanceRequest = {
  /** @default "ConfirmProductInstance" */
  action?: "ConfirmProductInstance";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance. */
  instanceId: string;
  /** The product code. This must be a product code that you own. */
  productCode: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionConfirmProductInstanceRequestSchema: Schema<ActionConfirmProductInstanceRequest> =
  s.object<ActionConfirmProductInstanceRequest>(
    {
      action: s.defaulted(s.literal("ConfirmProductInstance"), "ConfirmProductInstance"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      productCode: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        productCode: "ProductCode",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
