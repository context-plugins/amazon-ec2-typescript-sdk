import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationSpecificationSchema,
  type CapacityReservationSpecification,
} from "./capacity-reservation-specification.js";

export type ActionModifyInstanceCapacityReservationAttributesRequest = {
  /** @default "ModifyInstanceCapacityReservationAttributes" */
  action?: "ModifyInstanceCapacityReservationAttributes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance to be modified. */
  instanceId: string;
  capacityReservationSpecification: CapacityReservationSpecification;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceCapacityReservationAttributesRequestSchema: Schema<ActionModifyInstanceCapacityReservationAttributesRequest> =
  s.object<ActionModifyInstanceCapacityReservationAttributesRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyInstanceCapacityReservationAttributes"),
        "ModifyInstanceCapacityReservationAttributes",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      capacityReservationSpecification: capacityReservationSpecificationSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        capacityReservationSpecification: "CapacityReservationSpecification",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
