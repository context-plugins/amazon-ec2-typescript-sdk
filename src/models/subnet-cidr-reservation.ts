import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservationTypeSubnetCidrReservationSchema,
  type ReservationTypeSubnetCidrReservation,
} from "./reservation-type-subnet-cidr-reservation.js";
import { tagSchema, type Tag } from "./tag.js";

export type SubnetCidrReservation = {
  /** The ID of the subnet CIDR reservation. */
  subnetCidrReservationId?: string;
  /** The ID of the subnet. */
  subnetId?: string;
  /** The CIDR that has been reserved. */
  cidr?: string;
  /** The type of reservation. */
  reservationType?: ReservationTypeSubnetCidrReservation;
  /** The ID of the account that owns the subnet CIDR reservation. */
  ownerId?: string;
  /** The description assigned to the subnet CIDR reservation. */
  description?: string;
  /** The tags assigned to the subnet CIDR reservation. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetCidrReservationSchema: Schema<SubnetCidrReservation> = s.object<SubnetCidrReservation>(
  {
    subnetCidrReservationId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    cidr: s.optional(s.string()),
    reservationType: s.optional(s.lazy(() => reservationTypeSubnetCidrReservationSchema)),
    ownerId: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      subnetCidrReservationId: "SubnetCidrReservationId",
      subnetId: "SubnetId",
      cidr: "Cidr",
      reservationType: "ReservationType",
      ownerId: "OwnerId",
      description: "Description",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
