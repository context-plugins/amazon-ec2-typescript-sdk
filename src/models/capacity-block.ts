import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateCapacityBlockSchema, type StateCapacityBlock } from "./state-capacity-block.js";
import { tagSchema, type Tag } from "./tag.js";

export type CapacityBlock = {
  /** The ID of the Capacity Block. */
  capacityBlockId?: string;
  /** The EC2 UltraServer type of the Capacity Block. */
  ultraserverType?: string;
  /** The Availability Zone of the Capacity Block. */
  availabilityZone?: string;
  /** The Availability Zone ID of the Capacity Block. */
  availabilityZoneId?: string;
  /** The ID of the Capacity Reservation. */
  capacityReservationIds?: string[];
  /** The date and time at which the Capacity Block was started. */
  startDate?: Date;
  /**
   * The date and time at which the Capacity Block expires. When a Capacity Block expires, all
   * instances in the Capacity Block are terminated.
   */
  endDate?: Date;
  /** The date and time at which the Capacity Block was created. */
  createDate?: Date;
  /** The state of the Capacity Block. */
  state?: StateCapacityBlock;
  /** The tags assigned to the Capacity Block. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityBlockSchema: Schema<CapacityBlock> = s.object<CapacityBlock>(
  {
    capacityBlockId: s.optional(s.string()),
    ultraserverType: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    capacityReservationIds: s.optional(s.array(s.string())),
    startDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    createDate: s.optional(s.dateTime()),
    state: s.optional(s.lazy(() => stateCapacityBlockSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      capacityBlockId: "CapacityBlockId",
      ultraserverType: "UltraserverType",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      capacityReservationIds: "CapacityReservationIds",
      startDate: "StartDate",
      endDate: "EndDate",
      createDate: "CreateDate",
      state: "State",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
