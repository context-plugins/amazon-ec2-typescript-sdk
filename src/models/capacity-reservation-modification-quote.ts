import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modificationQuoteCurrentConfigurationSchema,
  type ModificationQuoteCurrentConfiguration,
} from "./modification-quote-current-configuration.js";
import { modificationTermsSchema, type ModificationTerms } from "./modification-terms.js";
import {
  quoteStateCapacityReservationModificationQuoteSchema,
  type QuoteStateCapacityReservationModificationQuote,
} from "./quote-state-capacity-reservation-modification-quote.js";
import { tagSchema, type Tag } from "./tag.js";

export type CapacityReservationModificationQuote = {
  /** The ID of the modification quote. */
  capacityReservationModificationQuoteId?: string;
  /** The ID of the Capacity Reservation associated with the modification quote. */
  capacityReservationId?: string;
  /** The date and time at which the modification quote was created. */
  createTime?: Date;
  /** The date and time at which the modification quote expires. */
  expirationTime?: Date;
  /**
   * The state of the modification quote itself. Possible values are: active - The quote can still
   * be used. expired - The quote can no longer be used. A quote becomes expired at its
   * expirationTime.
   */
  quoteState?: QuoteStateCapacityReservationModificationQuote;
  currentConfiguration?: ModificationQuoteCurrentConfiguration;
  modificationTerms?: ModificationTerms;
  /** The tags assigned to the modification quote. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationModificationQuoteSchema: Schema<CapacityReservationModificationQuote> =
  s.object<CapacityReservationModificationQuote>(
    {
      capacityReservationModificationQuoteId: s.optional(s.string()),
      capacityReservationId: s.optional(s.string()),
      createTime: s.optional(s.dateTime()),
      expirationTime: s.optional(s.dateTime()),
      quoteState: s.optional(s.lazy(() => quoteStateCapacityReservationModificationQuoteSchema)),
      currentConfiguration: s.optional(s.lazy(() => modificationQuoteCurrentConfigurationSchema)),
      modificationTerms: s.optional(s.lazy(() => modificationTermsSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        capacityReservationModificationQuoteId: "CapacityReservationModificationQuoteId",
        capacityReservationId: "CapacityReservationId",
        createTime: "CreateTime",
        expirationTime: "ExpirationTime",
        quoteState: "QuoteState",
        currentConfiguration: "CurrentConfiguration",
        modificationTerms: "ModificationTerms",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
