import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfirmProductInstanceRequest = {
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

export const confirmProductInstanceRequestSchema: Schema<ConfirmProductInstanceRequest> =
  s.object<ConfirmProductInstanceRequest>(
    {
      instanceId: s.string(),
      productCode: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceId: "InstanceId",
        productCode: "ProductCode",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
