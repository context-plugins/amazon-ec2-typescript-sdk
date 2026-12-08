import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstancesConfigurationSchema,
  type ReservedInstancesConfiguration,
} from "./reserved-instances-configuration.js";

export type ReservedInstancesModificationResult = {
  /**
   * The ID for the Reserved Instances that were created as part of the modification request. This
   * field is only available when the modification is fulfilled.
   */
  reservedInstancesId?: string;
  targetConfiguration?: ReservedInstancesConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesModificationResultSchema: Schema<ReservedInstancesModificationResult> =
  s.object<ReservedInstancesModificationResult>(
    {
      reservedInstancesId: s.optional(s.string()),
      targetConfiguration: s.optional(s.lazy(() => reservedInstancesConfigurationSchema)),
      _keysMap: {
        reservedInstancesId: "ReservedInstancesId",
        targetConfiguration: "TargetConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
