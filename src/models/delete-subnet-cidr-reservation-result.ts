import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetCidrReservationSchema, type SubnetCidrReservation } from "./subnet-cidr-reservation.js";

export type DeleteSubnetCidrReservationResult = {
  deletedSubnetCidrReservation?: SubnetCidrReservation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubnetCidrReservationResultSchema: Schema<DeleteSubnetCidrReservationResult> =
  s.object<DeleteSubnetCidrReservationResult>(
    {
      deletedSubnetCidrReservation: s.optional(s.lazy(() => subnetCidrReservationSchema)),
      _keysMap: {
        deletedSubnetCidrReservation: "DeletedSubnetCidrReservation",
      },
    },
    { additionalProperties: s.json() },
  );
