import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetHostReservationPurchasePreviewRequest = {
  /** @default "GetHostReservationPurchasePreview" */
  action?: "GetHostReservationPurchasePreview";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Dedicated Hosts with which the reservation is associated. */
  hostIdSet: string[];
  /** The offering ID of the reservation. */
  offeringId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetHostReservationPurchasePreviewRequestSchema: Schema<ActionGetHostReservationPurchasePreviewRequest> =
  s.object<ActionGetHostReservationPurchasePreviewRequest>(
    {
      action: s.defaulted(
        s.literal("GetHostReservationPurchasePreview"),
        "GetHostReservationPurchasePreview",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      hostIdSet: s.array(s.string()),
      offeringId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        hostIdSet: "HostIdSet",
        offeringId: "OfferingId",
      },
    },
    { additionalProperties: s.json() },
  );
