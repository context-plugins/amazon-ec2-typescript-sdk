import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateAndOverridesResponseSchema,
  type LaunchTemplateAndOverridesResponse,
} from "./launch-template-and-overrides-response.js";
import { lifecycleSchema, type Lifecycle } from "./lifecycle.js";

export type DescribeFleetError = {
  launchTemplateAndOverrides?: LaunchTemplateAndOverridesResponse;
  /**
   * Indicates if the instance that could not be launched was a Spot, On-Demand, Capacity Block for
   * ML, or interruptible Capacity Reservation instance. If you are using ReservedCapacityOptions
   * with on-demand-capacity-reservation in the ReservationTypes list, the value can also be
   * on-demand-capacity-reservation.
   */
  lifecycle?: Lifecycle;
  /**
   * The error code that indicates why the instance could not be launched. For more information
   * about error codes, see Error codes.
   */
  errorCode?: string;
  /**
   * The error message that describes why the instance could not be launched. For more information
   * about error messages, see Error codes.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetErrorSchema: Schema<DescribeFleetError> = s.object<DescribeFleetError>(
  {
    launchTemplateAndOverrides: s.optional(s.lazy(() => launchTemplateAndOverridesResponseSchema)),
    lifecycle: s.optional(s.lazy(() => lifecycleSchema)),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      launchTemplateAndOverrides: "LaunchTemplateAndOverrides",
      lifecycle: "Lifecycle",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
