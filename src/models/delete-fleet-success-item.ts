import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentFleetStateAmazonElasticComputeCloudFleetApiSchema,
  type CurrentFleetStateAmazonElasticComputeCloudFleetApi,
} from "./current-fleet-state-amazon-elastic-compute-cloud-fleet-api.js";
import {
  previousFleetStateAmazonElasticComputeCloudFleetApiSchema,
  type PreviousFleetStateAmazonElasticComputeCloudFleetApi,
} from "./previous-fleet-state-amazon-elastic-compute-cloud-fleet-api.js";

export type DeleteFleetSuccessItem = {
  /** The current state of the EC2 Fleet. */
  currentFleetState?: CurrentFleetStateAmazonElasticComputeCloudFleetApi;
  /** The previous state of the EC2 Fleet. */
  previousFleetState?: PreviousFleetStateAmazonElasticComputeCloudFleetApi;
  /** The ID of the EC2 Fleet. */
  fleetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetSuccessItemSchema: Schema<DeleteFleetSuccessItem> = s.object<DeleteFleetSuccessItem>(
  {
    currentFleetState: s.optional(s.lazy(() => currentFleetStateAmazonElasticComputeCloudFleetApiSchema)),
    previousFleetState: s.optional(s.lazy(() => previousFleetStateAmazonElasticComputeCloudFleetApiSchema)),
    fleetId: s.optional(s.string()),
    _keysMap: {
      currentFleetState: "CurrentFleetState",
      previousFleetState: "PreviousFleetState",
      fleetId: "FleetId",
    },
  },
  { additionalProperties: s.json() },
);
