import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  endDateTypeVariantGeceunSchema,
  type EndDateTypeVariantGeceun,
} from "./end-date-type-variant-geceun.js";
import {
  instanceMatchCriteriaVariantAzjdncSchema,
  type InstanceMatchCriteriaVariantAzjdnc,
} from "./instance-match-criteria-variant-azjdnc.js";

export type ActionModifyCapacityReservationRequest = {
  /** @default "ModifyCapacityReservation" */
  action?: "ModifyCapacityReservation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation. */
  capacityReservationId: string;
  /**
   * The number of instances for which to reserve capacity. The number of instances can't be
   * increased or decreased by more than 1000 in a single request.
   */
  instanceCount?: number;
  /**
   * The date and time at which the Capacity Reservation expires. When a Capacity Reservation
   * expires, the reserved capacity is released and you can no longer launch instances into it. The
   * Capacity Reservation's state changes to expired when it reaches its end date and time. The
   * Capacity Reservation is cancelled within an hour from the specified time. For example, if you
   * specify 5/31/2019, 13:30:55, the Capacity Reservation is guaranteed to end between 13:30:55 and
   * 14:30:55 on 5/31/2019. You must provide an EndDate value if EndDateType is limited. Omit
   * EndDate if EndDateType is unlimited.
   */
  endDate?: Date;
  /**
   * Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one
   * of the following end types: unlimited - The Capacity Reservation remains active until you
   * explicitly cancel it. Do not provide an EndDate value if EndDateType is unlimited. limited -
   * The Capacity Reservation expires automatically at a specified date and time. You must provide
   * an EndDate value if EndDateType is limited.
   */
  endDateType?: EndDateTypeVariantGeceun;
  /** Reserved. Capacity Reservations you have created are accepted by default. */
  accept?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Reserved for future use. */
  additionalInfo?: string;
  /**
   * The matching criteria (instance eligibility) that you want to use in the modified Capacity
   * Reservation. If you change the instance eligibility of an existing Capacity Reservation from
   * targeted to open, any running instances that match the attributes of the Capacity Reservation,
   * have the CapacityReservationPreference set to open, and are not yet running in the Capacity
   * Reservation, will automatically use the modified Capacity Reservation. To modify the instance
   * eligibility, the Capacity Reservation must be completely idle (zero usage).
   */
  instanceMatchCriteria?: InstanceMatchCriteriaVariantAzjdnc;
  /**
   * Indicates that you accept the modification terms of the quote identified by QuoteId. To apply a
   * quoted modification, set this parameter to true.
   */
  acceptModificationTerms?: boolean;
  /**
   * The new start date for the Capacity Reservation, in the ISO8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ). Applies to future-dated Capacity Reservations only. Requires a
   * quote from CreateCapacityReservationDateChangeQuote; pass the quote ID in QuoteId with
   * AcceptModificationTerms set to true.
   */
  startDate?: Date;
  /**
   * The ID of the quote that describes the modification you want to apply. Generate a quote by
   * using CreateCapacityReservationDateChangeQuote. The quote must be in the active state, and each
   * quote can be used only once.
   */
  quoteId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyCapacityReservationRequestSchema: Schema<ActionModifyCapacityReservationRequest> =
  s.object<ActionModifyCapacityReservationRequest>(
    {
      action: s.defaulted(s.literal("ModifyCapacityReservation"), "ModifyCapacityReservation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationId: s.string(),
      instanceCount: s.optional(s.int()),
      endDate: s.optional(s.dateTime()),
      endDateType: s.optional(s.lazy(() => endDateTypeVariantGeceunSchema)),
      accept: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      additionalInfo: s.optional(s.string()),
      instanceMatchCriteria: s.optional(s.lazy(() => instanceMatchCriteriaVariantAzjdncSchema)),
      acceptModificationTerms: s.optional(s.boolean()),
      startDate: s.optional(s.dateTime()),
      quoteId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationId: "CapacityReservationId",
        instanceCount: "InstanceCount",
        endDate: "EndDate",
        endDateType: "EndDateType",
        accept: "Accept",
        dryRun: "DryRun",
        additionalInfo: "AdditionalInfo",
        instanceMatchCriteria: "InstanceMatchCriteria",
        acceptModificationTerms: "AcceptModificationTerms",
        startDate: "StartDate",
        quoteId: "QuoteId",
      },
    },
    { additionalProperties: s.json() },
  );
