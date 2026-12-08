import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  priceScheduleSpecificationSchema,
  type PriceScheduleSpecification,
} from "./price-schedule-specification.js";

export type ActionCreateReservedInstancesListingRequest = {
  /** @default "CreateReservedInstancesListing" */
  action?: "CreateReservedInstancesListing";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the active Standard Reserved Instance. */
  reservedInstancesId: string;
  /**
   * The number of instances that are a part of a Reserved Instance account to be listed in the
   * Reserved Instance Marketplace. This number should be less than or equal to the instance count
   * associated with the Reserved Instance ID specified in this call.
   */
  instanceCount: number;
  /**
   * A list specifying the price of the Standard Reserved Instance for each month remaining in the
   * Reserved Instance term.
   */
  priceSchedules: PriceScheduleSpecification[];
  /**
   * Unique, case-sensitive identifier you provide to ensure idempotency of your listings. This
   * helps avoid duplicate listings. For more information, see Ensuring Idempotency.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateReservedInstancesListingRequestSchema: Schema<ActionCreateReservedInstancesListingRequest> =
  s.object<ActionCreateReservedInstancesListingRequest>(
    {
      action: s.defaulted(s.literal("CreateReservedInstancesListing"), "CreateReservedInstancesListing"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      reservedInstancesId: s.string(),
      instanceCount: s.int(),
      priceSchedules: s.array(s.lazy(() => priceScheduleSpecificationSchema)),
      clientToken: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        reservedInstancesId: "ReservedInstancesId",
        instanceCount: "InstanceCount",
        priceSchedules: "PriceSchedules",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
