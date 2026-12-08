import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adjustmentStatusSchema, type AdjustmentStatus } from "./adjustment-status.js";
import { capacityAllocationSchema, type CapacityAllocation } from "./capacity-allocation.js";
import {
  capacityReservationAdjustmentDetailsSchema,
  type CapacityReservationAdjustmentDetails,
} from "./capacity-reservation-adjustment-details.js";
import {
  capacityReservationCommitmentInfoSchema,
  type CapacityReservationCommitmentInfo,
} from "./capacity-reservation-commitment-info.js";
import { deliveryPreferenceSchema, type DeliveryPreference } from "./delivery-preference.js";
import { endDateTypeSchema, type EndDateType } from "./end-date-type.js";
import { instanceMatchCriteriaSchema, type InstanceMatchCriteria } from "./instance-match-criteria.js";
import { instancePlatformSchema, type InstancePlatform } from "./instance-platform.js";
import {
  interruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApiSchema,
  type InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi,
} from "./interruptible-capacity-allocation-amazon-elastic-compute-cloud-operations-api.js";
import { interruptionInfoSchema, type InterruptionInfo } from "./interruption-info.js";
import { launchStatusSchema, type LaunchStatus } from "./launch-status.js";
import {
  reservationTypeCapacityReservationSchema,
  type ReservationTypeCapacityReservation,
} from "./reservation-type-capacity-reservation.js";
import { stateActiveSchema, type StateActive } from "./state-active.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  tenancyCapacityReservationSchema,
  type TenancyCapacityReservation,
} from "./tenancy-capacity-reservation.js";
import {
  zeroSizePreferenceCapacityReservationSchema,
  type ZeroSizePreferenceCapacityReservation,
} from "./zero-size-preference-capacity-reservation.js";

export type CapacityReservationAmazonElasticComputeCloudOperationsApi = {
  /** The ID of the Capacity Reservation. */
  capacityReservationId?: string;
  /** The ID of the Amazon Web Services account that owns the Capacity Reservation. */
  ownerId?: string;
  /** The Amazon Resource Name (ARN) of the Capacity Reservation. */
  capacityReservationArn?: string;
  /** The ID of the Availability Zone in which the capacity is reserved. */
  availabilityZoneId?: string;
  /** The type of instance for which the Capacity Reservation reserves capacity. */
  instanceType?: string;
  /** The type of operating system for which the Capacity Reservation reserves capacity. */
  instancePlatform?: InstancePlatform;
  /** The Availability Zone in which the capacity is reserved. */
  availabilityZone?: string;
  /**
   * Indicates the tenancy of the Capacity Reservation. A Capacity Reservation can have one of the
   * following tenancy settings: default - The Capacity Reservation is created on hardware that is
   * shared with other Amazon Web Services accounts. dedicated - The Capacity Reservation is created
   * on single-tenant hardware that is dedicated to a single Amazon Web Services account.
   */
  tenancy?: TenancyCapacityReservation;
  /** The total number of instances for which the Capacity Reservation reserves capacity. */
  totalInstanceCount?: number;
  /**
   * The remaining capacity. Indicates the number of instances that can be launched in the Capacity
   * Reservation.
   */
  availableInstanceCount?: number;
  /**
   * Indicates whether the Capacity Reservation supports EBS-optimized instances. This optimization
   * provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide
   * optimal I/O performance. This optimization isn't available with all instance types. Additional
   * usage charges apply when using an EBS- optimized instance.
   */
  ebsOptimized?: boolean;
  /** Deprecated. */
  ephemeralStorage?: boolean;
  /**
   * The current state of the Capacity Reservation. A Capacity Reservation can be in one of the
   * following states: active - The capacity is available for use. expired - The Capacity
   * Reservation expired automatically at the date and time specified in your reservation request.
   * The reserved capacity is no longer available for your use. cancelled - The Capacity Reservation
   * was canceled. The reserved capacity is no longer available for your use. pending - The Capacity
   * Reservation request was successful but the capacity provisioning is still pending. failed - The
   * Capacity Reservation request has failed. A
   */
  state?: StateActive;
  /** The date and time the Capacity Reservation was started. */
  startDate?: Date;
  /**
   * The date and time the Capacity Reservation expires. When a Capacity Reservation expires, the
   * reserved capacity is released and you can no longer launch instances into it. The Capacity
   * Reservation's state changes to expired when it reaches its end date and time.
   */
  endDate?: Date;
  /**
   * Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one
   * of the following end types: unlimited - The Capacity Reservation remains active until you
   * explicitly cancel it. limited - The Capacity Reservation expires automatically at a specified
   * date and time.
   */
  endDateType?: EndDateType;
  /**
   * Indicates the type of instance launches that the Capacity Reservation accepts. The options
   * include: open - The Capacity Reservation accepts all instances that have matching attributes
   * (instance type, platform, and Availability Zone). Instances that have matching attributes
   * launch into the Capacity Reservation automatically without specifying any additional
   * parameters. targeted - The Capacity Reservation only accepts instances that have matching
   * attributes (instance type, platform, and Availability Zone), and explicitly target the Capacity
   * Reservation. This ensures that only permitted instances
   */
  instanceMatchCriteria?: InstanceMatchCriteria;
  /** The date and time the Capacity Reservation was created. */
  createDate?: Date;
  /** Any tags assigned to the Capacity Reservation. */
  tags?: Tag[];
  /**
   * The Amazon Resource Name (ARN) of the Outpost on which the Capacity Reservation was created.
   */
  outpostArn?: string;
  /**
   * The ID of the Capacity Reservation Fleet to which the Capacity Reservation belongs. Only valid
   * for Capacity Reservations that were created by a Capacity Reservation Fleet.
   */
  capacityReservationFleetId?: string;
  /**
   * The Amazon Resource Name (ARN) of the cluster placement group in which the Capacity Reservation
   * was created. For more information, see Capacity Reservations for cluster placement groups in
   * the Amazon EC2 User Guide.
   */
  placementGroupArn?: string;
  /** Information about instance capacity usage. */
  capacityAllocations?: CapacityAllocation[];
  /** The type of Capacity Reservation. */
  reservationType?: ReservationTypeCapacityReservation;
  /**
   * The ID of the Amazon Web Services account to which billing of the unused capacity of the
   * Capacity Reservation is assigned.
   */
  unusedReservationBillingOwnerId?: string;
  commitmentInfo?: CapacityReservationCommitmentInfo;
  /**
   * The delivery method for a future-dated Capacity Reservation. incremental indicates that the
   * requested capacity is delivered in addition to any running instances and reserved capacity that
   * you have in your account at the requested date and time.
   */
  deliveryPreference?: DeliveryPreference;
  /** The ID of the Capacity Block. */
  capacityBlockId?: string;
  /**
   * Indicates whether this Capacity Reservation is interruptible, meaning instances may be
   * terminated when the owner reclaims capacity.
   */
  interruptible?: boolean;
  interruptibleCapacityAllocation?: InterruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApi;
  interruptionInfo?: InterruptionInfo;
  /**
   * The status of the most recent modification to the Capacity Reservation. A Capacity Reservation
   * can have one of the following adjustment statuses: requested - The modification was requested
   * and is being processed. applied - The modification was applied to the Capacity Reservation.
   * rejected - The modification was not applied and the Capacity Reservation keeps its existing
   * configuration. This field is not returned if the Capacity Reservation has never been modified.
   */
  adjustmentStatus?: AdjustmentStatus;
  adjustmentDetails?: CapacityReservationAdjustmentDetails;
  /**
   * The start date that you originally requested for the Capacity Reservation, in the ISO8601
   * format in the UTC time zone (YYYY-MM-DDThh:mm:ss.sssZ). This value doesn't change when you push
   * out the start date.
   */
  originalStartDate?: Date;
  /**
   * The zero-size preference configured for the interruptible Capacity Reservation. A value of
   * retain keeps the interruptible Capacity Reservation active at zero capacity when you reduce its
   * allocation to zero. A value of default cancels the interruptible Capacity Reservation when you
   * reduce its allocation to zero.
   */
  zeroSizePreference?: ZeroSizePreferenceCapacityReservation;
  /**
   * Only supported for UltraServers. Indicates whether you can launch instances into the Capacity
   * Reservation. A Capacity Reservation can have the following launch statuses: launchable - You
   * can launch instances into the Capacity Reservation. unlaunchable - You can't launch instances
   * into the Capacity Reservation. For example, the Capacity Reservation is not active.
   */
  launchStatus?: LaunchStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationAmazonElasticComputeCloudOperationsApiSchema: Schema<CapacityReservationAmazonElasticComputeCloudOperationsApi> =
  s.object<CapacityReservationAmazonElasticComputeCloudOperationsApi>(
    {
      capacityReservationId: s.optional(s.string()),
      ownerId: s.optional(s.string()),
      capacityReservationArn: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      instancePlatform: s.optional(s.lazy(() => instancePlatformSchema)),
      availabilityZone: s.optional(s.string()),
      tenancy: s.optional(s.lazy(() => tenancyCapacityReservationSchema)),
      totalInstanceCount: s.optional(s.int()),
      availableInstanceCount: s.optional(s.int()),
      ebsOptimized: s.optional(s.boolean()),
      ephemeralStorage: s.optional(s.boolean()),
      state: s.optional(s.lazy(() => stateActiveSchema)),
      startDate: s.optional(s.dateTime()),
      endDate: s.optional(s.dateTime()),
      endDateType: s.optional(s.lazy(() => endDateTypeSchema)),
      instanceMatchCriteria: s.optional(s.lazy(() => instanceMatchCriteriaSchema)),
      createDate: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      outpostArn: s.optional(s.string()),
      capacityReservationFleetId: s.optional(s.string()),
      placementGroupArn: s.optional(s.string()),
      capacityAllocations: s.optional(s.array(s.lazy(() => capacityAllocationSchema))),
      reservationType: s.optional(s.lazy(() => reservationTypeCapacityReservationSchema)),
      unusedReservationBillingOwnerId: s.optional(s.string()),
      commitmentInfo: s.optional(s.lazy(() => capacityReservationCommitmentInfoSchema)),
      deliveryPreference: s.optional(s.lazy(() => deliveryPreferenceSchema)),
      capacityBlockId: s.optional(s.string()),
      interruptible: s.optional(s.boolean()),
      interruptibleCapacityAllocation: s.optional(
        s.lazy(() => interruptibleCapacityAllocationAmazonElasticComputeCloudOperationsApiSchema),
      ),
      interruptionInfo: s.optional(s.lazy(() => interruptionInfoSchema)),
      adjustmentStatus: s.optional(s.lazy(() => adjustmentStatusSchema)),
      adjustmentDetails: s.optional(s.lazy(() => capacityReservationAdjustmentDetailsSchema)),
      originalStartDate: s.optional(s.dateTime()),
      zeroSizePreference: s.optional(s.lazy(() => zeroSizePreferenceCapacityReservationSchema)),
      launchStatus: s.optional(s.lazy(() => launchStatusSchema)),
      _keysMap: {
        capacityReservationId: "CapacityReservationId",
        ownerId: "OwnerId",
        capacityReservationArn: "CapacityReservationArn",
        availabilityZoneId: "AvailabilityZoneId",
        instanceType: "InstanceType",
        instancePlatform: "InstancePlatform",
        availabilityZone: "AvailabilityZone",
        tenancy: "Tenancy",
        totalInstanceCount: "TotalInstanceCount",
        availableInstanceCount: "AvailableInstanceCount",
        ebsOptimized: "EbsOptimized",
        ephemeralStorage: "EphemeralStorage",
        state: "State",
        startDate: "StartDate",
        endDate: "EndDate",
        endDateType: "EndDateType",
        instanceMatchCriteria: "InstanceMatchCriteria",
        createDate: "CreateDate",
        tags: "Tags",
        outpostArn: "OutpostArn",
        capacityReservationFleetId: "CapacityReservationFleetId",
        placementGroupArn: "PlacementGroupArn",
        capacityAllocations: "CapacityAllocations",
        reservationType: "ReservationType",
        unusedReservationBillingOwnerId: "UnusedReservationBillingOwnerId",
        commitmentInfo: "CommitmentInfo",
        deliveryPreference: "DeliveryPreference",
        capacityBlockId: "CapacityBlockId",
        interruptible: "Interruptible",
        interruptibleCapacityAllocation: "InterruptibleCapacityAllocation",
        interruptionInfo: "InterruptionInfo",
        adjustmentStatus: "AdjustmentStatus",
        adjustmentDetails: "AdjustmentDetails",
        originalStartDate: "OriginalStartDate",
        zeroSizePreference: "ZeroSizePreference",
        launchStatus: "LaunchStatus",
      },
    },
    { additionalProperties: s.json() },
  );
