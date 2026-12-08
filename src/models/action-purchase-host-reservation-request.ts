import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeVariantVwvmsdSchema,
  type CurrencyCodeVariantVwvmsd,
} from "./currency-code-variant-vwvmsd.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionPurchaseHostReservationRequest = {
  /** @default "PurchaseHostReservation" */
  action?: "PurchaseHostReservation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /**
   * The currency in which the totalUpfrontPrice, LimitPrice, and totalHourlyPrice amounts are
   * specified. At this time, the only supported currency is USD.
   */
  currencyCode?: CurrencyCodeVariantVwvmsd;
  /** The IDs of the Dedicated Hosts with which the reservation will be associated. */
  hostIdSet: string[];
  /**
   * The specified limit is checked against the total upfront cost of the reservation (calculated as
   * the offering's upfront cost multiplied by the host count). If the total upfront cost is greater
   * than the specified price limit, the request fails. This is used to ensure that the purchase
   * does not exceed the expected upfront cost of the purchase. At this time, the only supported
   * currency is USD. For example, to indicate a limit price of USD 100, specify 100.00.
   */
  limitPrice?: string;
  /** The ID of the offering. */
  offeringId: string;
  /** The tags to apply to the Dedicated Host Reservation during purchase. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPurchaseHostReservationRequestSchema: Schema<ActionPurchaseHostReservationRequest> =
  s.object<ActionPurchaseHostReservationRequest>(
    {
      action: s.defaulted(s.literal("PurchaseHostReservation"), "PurchaseHostReservation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      currencyCode: s.optional(s.lazy(() => currencyCodeVariantVwvmsdSchema)),
      hostIdSet: s.array(s.string()),
      limitPrice: s.optional(s.string()),
      offeringId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        currencyCode: "CurrencyCode",
        hostIdSet: "HostIdSet",
        limitPrice: "LimitPrice",
        offeringId: "OfferingId",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
