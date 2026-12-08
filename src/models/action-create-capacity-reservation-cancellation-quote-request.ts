import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateCapacityReservationCancellationQuoteRequest = {
  /** @default "CreateCapacityReservationCancellationQuote" */
  action?: "CreateCapacityReservationCancellationQuote";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Capacity Reservation. */
  capacityReservationId: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /** The tags to apply to the cancellation quote. */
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

export const actionCreateCapacityReservationCancellationQuoteRequestSchema: Schema<ActionCreateCapacityReservationCancellationQuoteRequest> =
  s.object<ActionCreateCapacityReservationCancellationQuoteRequest>(
    {
      action: s.defaulted(
        s.literal("CreateCapacityReservationCancellationQuote"),
        "CreateCapacityReservationCancellationQuote",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityReservationId: s.string(),
      clientToken: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityReservationId: "CapacityReservationId",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
