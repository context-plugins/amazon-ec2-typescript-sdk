import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteFleetErrorItemSchema, type DeleteFleetErrorItem } from "./delete-fleet-error-item.js";
import { deleteFleetSuccessItemSchema, type DeleteFleetSuccessItem } from "./delete-fleet-success-item.js";

export type DeleteFleetsResult = {
  /** Information about the EC2 Fleets that are successfully deleted. */
  successfulFleetDeletions?: DeleteFleetSuccessItem[];
  /** Information about the EC2 Fleets that are not successfully deleted. */
  unsuccessfulFleetDeletions?: DeleteFleetErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetsResultSchema: Schema<DeleteFleetsResult> = s.object<DeleteFleetsResult>(
  {
    successfulFleetDeletions: s.optional(s.array(s.lazy(() => deleteFleetSuccessItemSchema))),
    unsuccessfulFleetDeletions: s.optional(s.array(s.lazy(() => deleteFleetErrorItemSchema))),
    _keysMap: {
      successfulFleetDeletions: "SuccessfulFleetDeletions",
      unsuccessfulFleetDeletions: "UnsuccessfulFleetDeletions",
    },
  },
  { additionalProperties: s.json() },
);
