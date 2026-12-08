import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetCapacityReservationSchema,
  type FleetCapacityReservation,
} from "./fleet-capacity-reservation.js";
import {
  instanceMatchCriteriaCreateCapacityReservationFleetResultSchema,
  type InstanceMatchCriteriaCreateCapacityReservationFleetResult,
} from "./instance-match-criteria-create-capacity-reservation-fleet-result.js";
import {
  stateCreateCapacityReservationFleetResultSchema,
  type StateCreateCapacityReservationFleetResult,
} from "./state-create-capacity-reservation-fleet-result.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  tenancyCreateCapacityReservationFleetResultSchema,
  type TenancyCreateCapacityReservationFleetResult,
} from "./tenancy-create-capacity-reservation-fleet-result.js";

export type CreateCapacityReservationFleetResult = {
  /** The ID of the Capacity Reservation Fleet. */
  capacityReservationFleetId?: string;
  /** The status of the Capacity Reservation Fleet. */
  state?: StateCreateCapacityReservationFleetResult;
  /**
   * The total number of capacity units for which the Capacity Reservation Fleet reserves capacity.
   */
  totalTargetCapacity?: number;
  /** The requested capacity units that have been successfully reserved. */
  totalFulfilledCapacity?: number;
  /** The instance matching criteria for the Capacity Reservation Fleet. */
  instanceMatchCriteria?: InstanceMatchCriteriaCreateCapacityReservationFleetResult;
  /** The allocation strategy used by the Capacity Reservation Fleet. */
  allocationStrategy?: string;
  /** The date and time at which the Capacity Reservation Fleet was created. */
  createTime?: Date;
  /** The date and time at which the Capacity Reservation Fleet expires. */
  endDate?: Date;
  /** Indicates the tenancy of Capacity Reservation Fleet. */
  tenancy?: TenancyCreateCapacityReservationFleetResult;
  /** Information about the individual Capacity Reservations in the Capacity Reservation Fleet. */
  fleetCapacityReservations?: FleetCapacityReservation[];
  /** The tags assigned to the Capacity Reservation Fleet. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCapacityReservationFleetResultSchema: Schema<CreateCapacityReservationFleetResult> =
  s.object<CreateCapacityReservationFleetResult>(
    {
      capacityReservationFleetId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateCreateCapacityReservationFleetResultSchema)),
      totalTargetCapacity: s.optional(s.int()),
      totalFulfilledCapacity: s.optional(s.float64()),
      instanceMatchCriteria: s.optional(
        s.lazy(() => instanceMatchCriteriaCreateCapacityReservationFleetResultSchema),
      ),
      allocationStrategy: s.optional(s.string()),
      createTime: s.optional(s.dateTime()),
      endDate: s.optional(s.dateTime()),
      tenancy: s.optional(s.lazy(() => tenancyCreateCapacityReservationFleetResultSchema)),
      fleetCapacityReservations: s.optional(s.array(s.lazy(() => fleetCapacityReservationSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        capacityReservationFleetId: "CapacityReservationFleetId",
        state: "State",
        totalTargetCapacity: "TotalTargetCapacity",
        totalFulfilledCapacity: "TotalFulfilledCapacity",
        instanceMatchCriteria: "InstanceMatchCriteria",
        allocationStrategy: "AllocationStrategy",
        createTime: "CreateTime",
        endDate: "EndDate",
        tenancy: "Tenancy",
        fleetCapacityReservations: "FleetCapacityReservations",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
