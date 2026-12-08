import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateCapacityReservationBySplittingRequest = {
  /** @default "CreateCapacityReservationBySplitting" */
  action?: "CreateCapacityReservationBySplitting";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /** The ID of the Capacity Reservation from which you want to split the capacity. */
  sourceCapacityReservationId: string;
  /** The number of instances to split from the source Capacity Reservation. */
  instanceCount: number;
  /** The tags to apply to the new Capacity Reservation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateCapacityReservationBySplittingRequestSchema: Schema<ActionCreateCapacityReservationBySplittingRequest> =
  s.object<ActionCreateCapacityReservationBySplittingRequest>(
    {
      action: s.defaulted(
        s.literal("CreateCapacityReservationBySplitting"),
        "CreateCapacityReservationBySplitting",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      sourceCapacityReservationId: s.string(),
      instanceCount: s.int(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        clientToken: "ClientToken",
        sourceCapacityReservationId: "SourceCapacityReservationId",
        instanceCount: "InstanceCount",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
