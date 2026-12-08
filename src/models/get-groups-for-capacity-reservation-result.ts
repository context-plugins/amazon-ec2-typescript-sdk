import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationGroupSchema,
  type CapacityReservationGroup,
} from "./capacity-reservation-group.js";

export type GetGroupsForCapacityReservationResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the resource groups to which the Capacity Reservation has been added. */
  capacityReservationGroups?: CapacityReservationGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupsForCapacityReservationResultSchema: Schema<GetGroupsForCapacityReservationResult> =
  s.object<GetGroupsForCapacityReservationResult>(
    {
      nextToken: s.optional(s.string()),
      capacityReservationGroups: s.optional(s.array(s.lazy(() => capacityReservationGroupSchema))),
      _keysMap: {
        nextToken: "NextToken",
        capacityReservationGroups: "CapacityReservationGroups",
      },
    },
    { additionalProperties: s.json() },
  );
