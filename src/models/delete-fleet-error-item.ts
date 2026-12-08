import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteFleetErrorSchema, type DeleteFleetError } from "./delete-fleet-error.js";

export type DeleteFleetErrorItem = {
  error?: DeleteFleetError;
  /** The ID of the EC2 Fleet. */
  fleetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetErrorItemSchema: Schema<DeleteFleetErrorItem> = s.object<DeleteFleetErrorItem>(
  {
    error: s.optional(s.lazy(() => deleteFleetErrorSchema)),
    fleetId: s.optional(s.string()),
    _keysMap: {
      error: "Error",
      fleetId: "FleetId",
    },
  },
  { additionalProperties: s.json() },
);
