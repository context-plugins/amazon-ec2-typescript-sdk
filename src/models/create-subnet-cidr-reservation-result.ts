import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetCidrReservationSchema, type SubnetCidrReservation } from "./subnet-cidr-reservation.js";

export type CreateSubnetCidrReservationResult = {
  subnetCidrReservation?: SubnetCidrReservation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubnetCidrReservationResultSchema: Schema<CreateSubnetCidrReservationResult> =
  s.object<CreateSubnetCidrReservationResult>(
    {
      subnetCidrReservation: s.optional(s.lazy(() => subnetCidrReservationSchema)),
      _keysMap: {
        subnetCidrReservation: "SubnetCidrReservation",
      },
    },
    { additionalProperties: s.json() },
  );
