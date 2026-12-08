import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeVariantEbcaveSchema,
  type CurrencyCodeVariantEbcave,
} from "./currency-code-variant-ebcave.js";
import { purchaseSchema, type Purchase } from "./purchase.js";

export type PurchaseHostReservationResult = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /**
   * The currency in which the totalUpfrontPrice and totalHourlyPrice amounts are specified. At this
   * time, the only supported currency is USD.
   */
  currencyCode?: CurrencyCodeVariantEbcave;
  /** Describes the details of the purchase. */
  purchase?: Purchase[];
  /** The total hourly price of the reservation calculated per hour. */
  totalHourlyPrice?: string;
  /** The total amount charged to your account when you purchase the reservation. */
  totalUpfrontPrice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseHostReservationResultSchema: Schema<PurchaseHostReservationResult> =
  s.object<PurchaseHostReservationResult>(
    {
      clientToken: s.optional(s.string()),
      currencyCode: s.optional(s.lazy(() => currencyCodeVariantEbcaveSchema)),
      purchase: s.optional(s.array(s.lazy(() => purchaseSchema))),
      totalHourlyPrice: s.optional(s.string()),
      totalUpfrontPrice: s.optional(s.string()),
      _keysMap: {
        clientToken: "ClientToken",
        currencyCode: "CurrencyCode",
        purchase: "Purchase",
        totalHourlyPrice: "TotalHourlyPrice",
        totalUpfrontPrice: "TotalUpfrontPrice",
      },
    },
    { additionalProperties: s.json() },
  );
