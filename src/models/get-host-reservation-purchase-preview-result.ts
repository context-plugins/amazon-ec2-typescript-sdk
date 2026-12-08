import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeVariantEbcaveSchema,
  type CurrencyCodeVariantEbcave,
} from "./currency-code-variant-ebcave.js";
import { purchaseSchema, type Purchase } from "./purchase.js";

export type GetHostReservationPurchasePreviewResult = {
  /**
   * The currency in which the totalUpfrontPrice and totalHourlyPrice amounts are specified. At this
   * time, the only supported currency is USD.
   */
  currencyCode?: CurrencyCodeVariantEbcave;
  /**
   * The purchase information of the Dedicated Host reservation and the Dedicated Hosts associated
   * with it.
   */
  purchase?: Purchase[];
  /** The potential total hourly price of the reservation per hour. */
  totalHourlyPrice?: string;
  /** The potential total upfront price. This is billed immediately. */
  totalUpfrontPrice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHostReservationPurchasePreviewResultSchema: Schema<GetHostReservationPurchasePreviewResult> =
  s.object<GetHostReservationPurchasePreviewResult>(
    {
      currencyCode: s.optional(s.lazy(() => currencyCodeVariantEbcaveSchema)),
      purchase: s.optional(s.array(s.lazy(() => purchaseSchema))),
      totalHourlyPrice: s.optional(s.string()),
      totalUpfrontPrice: s.optional(s.string()),
      _keysMap: {
        currencyCode: "CurrencyCode",
        purchase: "Purchase",
        totalHourlyPrice: "TotalHourlyPrice",
        totalUpfrontPrice: "TotalUpfrontPrice",
      },
    },
    { additionalProperties: s.json() },
  );
