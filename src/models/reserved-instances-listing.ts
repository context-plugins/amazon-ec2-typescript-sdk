import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceCountSchema, type InstanceCount } from "./instance-count.js";
import { priceScheduleSchema, type PriceSchedule } from "./price-schedule.js";
import {
  statusAmazonElasticComputeCloudReservedInstancesListingApiSchema,
  type StatusAmazonElasticComputeCloudReservedInstancesListingApi,
} from "./status-amazon-elastic-compute-cloud-reserved-instances-listing-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type ReservedInstancesListing = {
  /**
   * A unique, case-sensitive key supplied by the client to ensure that the request is idempotent.
   * For more information, see Ensuring Idempotency.
   */
  clientToken?: string;
  /** The time the listing was created. */
  createDate?: Date;
  /** The number of instances in this state. */
  instanceCounts?: InstanceCount[];
  /** The price of the Reserved Instance listing. */
  priceSchedules?: PriceSchedule[];
  /** The ID of the Reserved Instance. */
  reservedInstancesId?: string;
  /** The ID of the Reserved Instance listing. */
  reservedInstancesListingId?: string;
  /** The status of the Reserved Instance listing. */
  status?: StatusAmazonElasticComputeCloudReservedInstancesListingApi;
  /**
   * The reason for the current status of the Reserved Instance listing. The response can be blank.
   */
  statusMessage?: string;
  /** Any tags assigned to the resource. */
  tags?: Tag[];
  /** The last modified timestamp of the listing. */
  updateDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesListingSchema: Schema<ReservedInstancesListing> =
  s.object<ReservedInstancesListing>(
    {
      clientToken: s.optional(s.string()),
      createDate: s.optional(s.dateTime()),
      instanceCounts: s.optional(s.array(s.lazy(() => instanceCountSchema))),
      priceSchedules: s.optional(s.array(s.lazy(() => priceScheduleSchema))),
      reservedInstancesId: s.optional(s.string()),
      reservedInstancesListingId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudReservedInstancesListingApiSchema)),
      statusMessage: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      updateDate: s.optional(s.dateTime()),
      _keysMap: {
        clientToken: "ClientToken",
        createDate: "CreateDate",
        instanceCounts: "InstanceCounts",
        priceSchedules: "PriceSchedules",
        reservedInstancesId: "ReservedInstancesId",
        reservedInstancesListingId: "ReservedInstancesListingId",
        status: "Status",
        statusMessage: "StatusMessage",
        tags: "Tags",
        updateDate: "UpdateDate",
      },
    },
    { additionalProperties: s.json() },
  );
