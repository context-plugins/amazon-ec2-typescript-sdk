import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modificationReservationUpdateSchema,
  type ModificationReservationUpdate,
} from "./modification-reservation-update.js";

export type ModificationTerms = {
  reservationUpdate?: ModificationReservationUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modificationTermsSchema: Schema<ModificationTerms> = s.object<ModificationTerms>(
  {
    reservationUpdate: s.optional(s.lazy(() => modificationReservationUpdateSchema)),
    _keysMap: {
      reservationUpdate: "ReservationUpdate",
    },
  },
  { additionalProperties: s.json() },
);
