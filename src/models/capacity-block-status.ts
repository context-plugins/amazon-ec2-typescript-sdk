import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationStatusSchema,
  type CapacityReservationStatus,
} from "./capacity-reservation-status.js";
import { interconnectStatusSchema, type InterconnectStatus } from "./interconnect-status.js";

export type CapacityBlockStatus = {
  /** The ID of the Capacity Block. */
  capacityBlockId?: string;
  /**
   * The status of the high-bandwidth accelerator interconnect. Possible states include: ok the
   * accelerator interconnect is healthy. impaired - accelerator interconnect communication is
   * impaired. insufficient-data - insufficient data to determine accelerator interconnect status.
   */
  interconnectStatus?: InterconnectStatus;
  /** The combined amount of Available and Unavailable capacity in the Capacity Block. */
  totalCapacity?: number;
  /**
   * The remaining capacity. Indicates the number of resources that can be launched into the
   * Capacity Block.
   */
  totalAvailableCapacity?: number;
  /**
   * The unavailable capacity. Indicates the instance capacity that is unavailable for use due to a
   * system status check failure.
   */
  totalUnavailableCapacity?: number;
  /** The availability of capacity for the Capacity Block reservations. */
  capacityReservationStatuses?: CapacityReservationStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityBlockStatusSchema: Schema<CapacityBlockStatus> = s.object<CapacityBlockStatus>(
  {
    capacityBlockId: s.optional(s.string()),
    interconnectStatus: s.optional(s.lazy(() => interconnectStatusSchema)),
    totalCapacity: s.optional(s.int()),
    totalAvailableCapacity: s.optional(s.int()),
    totalUnavailableCapacity: s.optional(s.int()),
    capacityReservationStatuses: s.optional(s.array(s.lazy(() => capacityReservationStatusSchema))),
    _keysMap: {
      capacityBlockId: "CapacityBlockId",
      interconnectStatus: "InterconnectStatus",
      totalCapacity: "TotalCapacity",
      totalAvailableCapacity: "TotalAvailableCapacity",
      totalUnavailableCapacity: "TotalUnavailableCapacity",
      capacityReservationStatuses: "CapacityReservationStatuses",
    },
  },
  { additionalProperties: s.json() },
);
