import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetHostReservationPurchasePreviewRequest = {
  /** The IDs of the Dedicated Hosts with which the reservation is associated. */
  hostIdSet: string[];
  /** The offering ID of the reservation. */
  offeringId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHostReservationPurchasePreviewRequestSchema: Schema<GetHostReservationPurchasePreviewRequest> =
  s.object<GetHostReservationPurchasePreviewRequest>(
    {
      hostIdSet: s.array(s.string()),
      offeringId: s.string(),
      _keysMap: {
        hostIdSet: "HostIdSet",
        offeringId: "OfferingId",
      },
    },
    { additionalProperties: s.json() },
  );
