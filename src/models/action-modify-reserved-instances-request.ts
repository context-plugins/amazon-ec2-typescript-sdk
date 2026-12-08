import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstancesConfigurationSchema,
  type ReservedInstancesConfiguration,
} from "./reserved-instances-configuration.js";

export type ActionModifyReservedInstancesRequest = {
  /** @default "ModifyReservedInstances" */
  action?: "ModifyReservedInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Reserved Instances to modify. */
  reservedInstancesIds: string[];
  /**
   * A unique, case-sensitive token you provide to ensure idempotency of your modification request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /** The configuration settings for the Reserved Instances to modify. */
  targetConfigurations: ReservedInstancesConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyReservedInstancesRequestSchema: Schema<ActionModifyReservedInstancesRequest> =
  s.object<ActionModifyReservedInstancesRequest>(
    {
      action: s.defaulted(s.literal("ModifyReservedInstances"), "ModifyReservedInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      reservedInstancesIds: s.array(s.string()),
      clientToken: s.optional(s.string()),
      targetConfigurations: s.array(s.lazy(() => reservedInstancesConfigurationSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        reservedInstancesIds: "ReservedInstancesIds",
        clientToken: "ClientToken",
        targetConfigurations: "TargetConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
