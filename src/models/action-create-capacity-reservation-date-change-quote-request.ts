import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateCapacityReservationDateChangeQuoteRequest = {
  /** @default "CreateCapacityReservationDateChangeQuote" */
  action?: "CreateCapacityReservationDateChangeQuote";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation. */
  capacityReservationId: string;
  /**
   * The requested new start date for the Capacity Reservation, in the ISO8601 format in the UTC
   * time zone (YYYY-MM-DDThh:mm:ss.sssZ). The new start date must be later than the current start
   * date and within the cumulative 30-day pushout limit.
   */
  newStartDate: Date;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /** The tags to apply to the date change quote. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateCapacityReservationDateChangeQuoteRequestSchema: Schema<ActionCreateCapacityReservationDateChangeQuoteRequest> =
  s.object<ActionCreateCapacityReservationDateChangeQuoteRequest>(
    {
      action: s.defaulted(
        s.literal("CreateCapacityReservationDateChangeQuote"),
        "CreateCapacityReservationDateChangeQuote",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationId: s.string(),
      newStartDate: s.dateTime(),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationId: "CapacityReservationId",
        newStartDate: "NewStartDate",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
