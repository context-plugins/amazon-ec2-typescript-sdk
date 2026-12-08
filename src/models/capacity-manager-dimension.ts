import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerTagDimensionSchema,
  type CapacityManagerTagDimension,
} from "./capacity-manager-tag-dimension.js";
import { reservationEndDateTypeSchema, type ReservationEndDateType } from "./reservation-end-date-type.js";
import { reservationStateSchema, type ReservationState } from "./reservation-state.js";
import {
  reservationTypeAmazonElasticComputeCloudOperationsApiSchema,
  type ReservationTypeAmazonElasticComputeCloudOperationsApi,
} from "./reservation-type-amazon-elastic-compute-cloud-operations-api.js";
import {
  tenancyCapacityManagerDimensionSchema,
  type TenancyCapacityManagerDimension,
} from "./tenancy-capacity-manager-dimension.js";

export type CapacityManagerDimension = {
  /** The Amazon Web Services Region where the capacity resource is located. */
  resourceRegion?: string;
  /** The unique identifier of the Availability Zone where the capacity resource is located. */
  availabilityZoneId?: string;
  /** The Amazon Web Services account ID that owns the capacity resource. */
  accountId?: string;
  /**
   * The name of the Amazon Web Services account that owns the capacity resource. This dimension is
   * only available when Organizations access is enabled for Capacity Manager.
   */
  accountName?: string;
  /** The EC2 instance family of the capacity resource. */
  instanceFamily?: string;
  /** The specific EC2 instance type of the capacity resource. */
  instanceType?: string;
  /** The platform or operating system of the instance. */
  instancePlatform?: string;
  /**
   * The Amazon Resource Name (ARN) of the capacity reservation. This provides a unique identifier
   * that can be used across Amazon Web Services services to reference the specific reservation.
   */
  reservationArn?: string;
  /** The unique identifier of the capacity reservation. */
  reservationId?: string;
  /** The type of capacity reservation. */
  reservationType?: ReservationTypeAmazonElasticComputeCloudOperationsApi;
  /**
   * The timestamp when the capacity reservation was originally created, in milliseconds since
   * epoch. This differs from the start timestamp as reservations can be created before they become
   * active.
   */
  reservationCreateTimestamp?: Date;
  /**
   * The timestamp when the capacity reservation becomes active and available for use, in
   * milliseconds since epoch. This is when the reservation begins providing capacity.
   */
  reservationStartTimestamp?: Date;
  /**
   * The timestamp when the capacity reservation expires and is no longer available, in milliseconds
   * since epoch. After this time, the reservation will not provide any capacity.
   */
  reservationEndTimestamp?: Date;
  /**
   * The type of end date for the capacity reservation. This indicates whether the reservation has a
   * fixed end date, is open-ended, or follows a specific termination pattern.
   */
  reservationEndDateType?: ReservationEndDateType;
  /**
   * The tenancy of the EC2 instances associated with this capacity dimension. Valid values are
   * 'default' for shared tenancy, 'dedicated' for dedicated instances, or 'host' for dedicated
   * hosts.
   */
  tenancy?: TenancyCapacityManagerDimension;
  /** The current state of the capacity reservation. */
  reservationState?: ReservationState;
  /**
   * The instance matching criteria for the capacity reservation, determining how instances are
   * matched to the reservation.
   */
  reservationInstanceMatchCriteria?: string;
  /**
   * The Amazon Web Services account ID that is financially responsible for unused capacity
   * reservation costs.
   */
  reservationUnusedFinancialOwner?: string;
  /**
   * The tags associated with the capacity resource, represented as key-value pairs. Only tags that
   * have been activated for monitoring via UpdateCapacityManagerMonitoredTagKeys are included.
   */
  tags?: CapacityManagerTagDimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityManagerDimensionSchema: Schema<CapacityManagerDimension> =
  s.object<CapacityManagerDimension>(
    {
      resourceRegion: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      accountId: s.optional(s.string()),
      accountName: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      instancePlatform: s.optional(s.string()),
      reservationArn: s.optional(s.string()),
      reservationId: s.optional(s.string()),
      reservationType: s.optional(s.lazy(() => reservationTypeAmazonElasticComputeCloudOperationsApiSchema)),
      reservationCreateTimestamp: s.optional(s.dateTime()),
      reservationStartTimestamp: s.optional(s.dateTime()),
      reservationEndTimestamp: s.optional(s.dateTime()),
      reservationEndDateType: s.optional(s.lazy(() => reservationEndDateTypeSchema)),
      tenancy: s.optional(s.lazy(() => tenancyCapacityManagerDimensionSchema)),
      reservationState: s.optional(s.lazy(() => reservationStateSchema)),
      reservationInstanceMatchCriteria: s.optional(s.string()),
      reservationUnusedFinancialOwner: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => capacityManagerTagDimensionSchema))),
      _keysMap: {
        resourceRegion: "ResourceRegion",
        availabilityZoneId: "AvailabilityZoneId",
        accountId: "AccountId",
        accountName: "AccountName",
        instanceFamily: "InstanceFamily",
        instanceType: "InstanceType",
        instancePlatform: "InstancePlatform",
        reservationArn: "ReservationArn",
        reservationId: "ReservationId",
        reservationType: "ReservationType",
        reservationCreateTimestamp: "ReservationCreateTimestamp",
        reservationStartTimestamp: "ReservationStartTimestamp",
        reservationEndTimestamp: "ReservationEndTimestamp",
        reservationEndDateType: "ReservationEndDateType",
        tenancy: "Tenancy",
        reservationState: "ReservationState",
        reservationInstanceMatchCriteria: "ReservationInstanceMatchCriteria",
        reservationUnusedFinancialOwner: "ReservationUnusedFinancialOwner",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
