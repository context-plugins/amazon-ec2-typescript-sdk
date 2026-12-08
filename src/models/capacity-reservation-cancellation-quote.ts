import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancellationTermsSchema, type CancellationTerms } from "./cancellation-terms.js";
import {
  capacityReservationConfigurationSchema,
  type CapacityReservationConfiguration,
} from "./capacity-reservation-configuration.js";
import { quoteStateSchema, type QuoteState } from "./quote-state.js";
import { tagSchema, type Tag } from "./tag.js";

export type CapacityReservationCancellationQuote = {
  /** The ID of the cancellation quote. */
  capacityReservationCancellationQuoteId?: string;
  /** The ID of the Capacity Reservation associated with the cancellation quote. */
  capacityReservationId?: string;
  /** The date and time at which the cancellation quote was created. */
  createTime?: Date;
  /** The date and time at which the cancellation quote expires. */
  expirationTime?: Date;
  /** The state of the cancellation quote. Possible values include pending, active, and expired. */
  quoteState?: QuoteState;
  currentConfiguration?: CapacityReservationConfiguration;
  /**
   * The cancellation terms associated with the quote, including the fee type and charge details.
   */
  cancellationTerms?: CancellationTerms[];
  /** The tags assigned to the cancellation quote. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationCancellationQuoteSchema: Schema<CapacityReservationCancellationQuote> =
  s.object<CapacityReservationCancellationQuote>(
    {
      capacityReservationCancellationQuoteId: s.optional(s.string()),
      capacityReservationId: s.optional(s.string()),
      createTime: s.optional(s.dateTime()),
      expirationTime: s.optional(s.dateTime()),
      quoteState: s.optional(s.lazy(() => quoteStateSchema)),
      currentConfiguration: s.optional(s.lazy(() => capacityReservationConfigurationSchema)),
      cancellationTerms: s.optional(s.array(s.lazy(() => cancellationTermsSchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        capacityReservationCancellationQuoteId: "CapacityReservationCancellationQuoteId",
        capacityReservationId: "CapacityReservationId",
        createTime: "CreateTime",
        expirationTime: "ExpirationTime",
        quoteState: "QuoteState",
        currentConfiguration: "CurrentConfiguration",
        cancellationTerms: "CancellationTerms",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
