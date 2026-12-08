import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createFleetErrorSchema, type CreateFleetError } from "./create-fleet-error.js";
import { createFleetInstanceSchema, type CreateFleetInstance } from "./create-fleet-instance.js";

export type CreateFleetResult = {
  /** The ID of the EC2 Fleet. */
  fleetId?: string;
  /**
   * Information about the instances that could not be launched by the fleet. Supported only for
   * fleets of type instant.
   */
  errors?: CreateFleetError[];
  /**
   * Information about the instances that were launched by the fleet. Supported only for fleets of
   * type instant.
   */
  instances?: CreateFleetInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetResultSchema: Schema<CreateFleetResult> = s.object<CreateFleetResult>(
  {
    fleetId: s.optional(s.string()),
    errors: s.optional(s.array(s.lazy(() => createFleetErrorSchema))),
    instances: s.optional(s.array(s.lazy(() => createFleetInstanceSchema))),
    _keysMap: {
      fleetId: "FleetId",
      errors: "Errors",
      instances: "Instances",
    },
  },
  { additionalProperties: s.json() },
);
