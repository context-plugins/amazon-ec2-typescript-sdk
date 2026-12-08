import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryPreferenceVariantApisepSchema,
  type DeliveryPreferenceVariantApisep,
} from "./delivery-preference-variant-apisep.js";
import {
  endDateTypeVariantWkasrqSchema,
  type EndDateTypeVariantWkasrq,
} from "./end-date-type-variant-wkasrq.js";
import {
  instanceMatchCriteriaVariantAjwblbSchema,
  type InstanceMatchCriteriaVariantAjwblb,
} from "./instance-match-criteria-variant-ajwblb.js";
import {
  instancePlatformVariantFjzewcSchema,
  type InstancePlatformVariantFjzewc,
} from "./instance-platform-variant-fjzewc.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";
import { tenancySchema, type Tenancy } from "./tenancy.js";

export type ActionCreateCapacityReservationRequest = {
  /** @default "CreateCapacityReservation" */
  action?: "CreateCapacityReservation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensure Idempotency.
   */
  clientToken?: string;
  /**
   * The instance type for which to reserve capacity. You can request future-dated Capacity
   * Reservations for instance types in the C, M, R, I, T, and G instance families only. For more
   * information, see Instance types in the Amazon EC2 User Guide.
   */
  instanceType: string;
  /** The type of operating system for which to reserve capacity. */
  instancePlatform: InstancePlatformVariantFjzewc;
  /** The Availability Zone in which to create the Capacity Reservation. */
  availabilityZone?: string;
  /** The ID of the Availability Zone in which to create the Capacity Reservation. */
  availabilityZoneId?: string;
  /**
   * Indicates the tenancy of the Capacity Reservation. A Capacity Reservation can have one of the
   * following tenancy settings: default - The Capacity Reservation is created on hardware that is
   * shared with other Amazon Web Services accounts. dedicated - The Capacity Reservation is created
   * on single-tenant hardware that is dedicated to a single Amazon Web Services account.
   */
  tenancy?: Tenancy;
  /**
   * The number of instances for which to reserve capacity. You can request future-dated Capacity
   * Reservations for an instance count with a minimum of 32 vCPUs. For example, if you request a
   * future-dated Capacity Reservation for m5.xlarge instances, you must request at least 8
   * instances (8 * m5.xlarge = 32 vCPUs). Valid range: 1 - 1000
   */
  instanceCount: number;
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
   * The date and time at which the Capacity Reservation expires. When a Capacity Reservation
   * expires, the reserved capacity is released and you can no longer launch instances into it. The
   * Capacity Reservation's state changes to expired when it reaches its end date and time. You must
   * provide an EndDate value if EndDateType is limited. Omit EndDate if EndDateType is unlimited.
   * If the EndDateType is limited, the Capacity Reservation is cancelled within an hour from the
   * specified time. For example, if you specify 5/31/2019, 13:30:55, the Capacity Reservation is
   * guaranteed to end between 13:30:55 and 1
   */
  endDate?: Date;
  /**
   * Indicates the way in which the Capacity Reservation ends. A Capacity Reservation can have one
   * of the following end types: unlimited - The Capacity Reservation remains active until you
   * explicitly cancel it. Do not provide an EndDate if the EndDateType is unlimited. limited - The
   * Capacity Reservation expires automatically at a specified date and time. You must provide an
   * EndDate value if the EndDateType value is limited.
   */
  endDateType?: EndDateTypeVariantWkasrq;
  /**
   * Indicates the type of instance launches that the Capacity Reservation accepts. The options
   * include: open - The Capacity Reservation automatically matches all instances that have matching
   * attributes (instance type, platform, and Availability Zone). Instances that have matching
   * attributes run in the Capacity Reservation automatically without specifying any additional
   * parameters. targeted - The Capacity Reservation only accepts instances that have matching
   * attributes (instance type, platform, and Availability Zone), and explicitly target the Capacity
   * Reservation. This ensures that only permitted
   */
  instanceMatchCriteria?: InstanceMatchCriteriaVariantAjwblb;
  /** The tags to apply to the Capacity Reservation during launch. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Not supported for future-dated Capacity Reservations. The Amazon Resource Name (ARN) of the
   * Outpost on which to create the Capacity Reservation.
   */
  outpostArn?: string;
  /**
   * Not supported for future-dated Capacity Reservations. The Amazon Resource Name (ARN) of the
   * cluster placement group in which to create the Capacity Reservation. For more information, see
   * Capacity Reservations for cluster placement groups in the Amazon EC2 User Guide.
   */
  placementGroupArn?: string;
  /**
   * Required for future-dated Capacity Reservations only. To create a Capacity Reservation for
   * immediate use, omit this parameter. The date and time at which the future-dated Capacity
   * Reservation should become available for use, in the ISO8601 format in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ). You can request a future-dated Capacity Reservation between 5 and
   * 120 days in advance.
   */
  startDate?: Date;
  /**
   * Required for future-dated Capacity Reservations only. To create a Capacity Reservation for
   * immediate use, omit this parameter. Specify a commitment duration, in seconds, for the
   * future-dated Capacity Reservation. The commitment duration is a minimum duration for which you
   * commit to having the future-dated Capacity Reservation in the active state in your account
   * after it has been delivered. For more information, see Commitment duration.
   */
  commitmentDuration?: number;
  /**
   * Required for future-dated Capacity Reservations only. To create a Capacity Reservation for
   * immediate use, omit this parameter. Indicates that the requested capacity will be delivered in
   * addition to any running instances or reserved capacity that you have in your account at the
   * requested date and time. The only supported value is incremental.
   */
  deliveryPreference?: DeliveryPreferenceVariantApisep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateCapacityReservationRequestSchema: Schema<ActionCreateCapacityReservationRequest> =
  s.object<ActionCreateCapacityReservationRequest>(
    {
      action: s.defaulted(s.literal("CreateCapacityReservation"), "CreateCapacityReservation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientToken: s.optional(s.string()),
      instanceType: s.string(),
      instancePlatform: instancePlatformVariantFjzewcSchema,
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      tenancy: s.optional(s.lazy(() => tenancySchema)),
      instanceCount: s.int(),
      ebsOptimized: s.optional(s.boolean()),
      ephemeralStorage: s.optional(s.boolean()),
      endDate: s.optional(s.dateTime()),
      endDateType: s.optional(s.lazy(() => endDateTypeVariantWkasrqSchema)),
      instanceMatchCriteria: s.optional(s.lazy(() => instanceMatchCriteriaVariantAjwblbSchema)),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      outpostArn: s.optional(s.string()),
      placementGroupArn: s.optional(s.string()),
      startDate: s.optional(s.dateTime()),
      commitmentDuration: s.optional(s.int()),
      deliveryPreference: s.optional(s.lazy(() => deliveryPreferenceVariantApisepSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientToken: "ClientToken",
        instanceType: "InstanceType",
        instancePlatform: "InstancePlatform",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        tenancy: "Tenancy",
        instanceCount: "InstanceCount",
        ebsOptimized: "EbsOptimized",
        ephemeralStorage: "EphemeralStorage",
        endDate: "EndDate",
        endDateType: "EndDateType",
        instanceMatchCriteria: "InstanceMatchCriteria",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        outpostArn: "OutpostArn",
        placementGroupArn: "PlacementGroupArn",
        startDate: "StartDate",
        commitmentDuration: "CommitmentDuration",
        deliveryPreference: "DeliveryPreference",
      },
    },
    { additionalProperties: s.json() },
  );
