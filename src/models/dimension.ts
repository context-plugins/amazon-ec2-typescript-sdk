import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the dimension to filter by. */
export const Dimension = {
  ResourceRegion: "resource-region",
  AvailabilityZoneId: "availability-zone-id",
  AccountId: "account-id",
  AccountName: "account-name",
  InstanceFamily: "instance-family",
  InstanceType: "instance-type",
  InstancePlatform: "instance-platform",
  ReservationArn: "reservation-arn",
  ReservationId: "reservation-id",
  ReservationType: "reservation-type",
  ReservationCreateTimestamp: "reservation-create-timestamp",
  ReservationStartTimestamp: "reservation-start-timestamp",
  ReservationEndTimestamp: "reservation-end-timestamp",
  ReservationEndDateType: "reservation-end-date-type",
  Tenancy: "tenancy",
  ReservationState: "reservation-state",
  ReservationInstanceMatchCriteria: "reservation-instance-match-criteria",
  ReservationUnusedFinancialOwner: "reservation-unused-financial-owner",
} as const;
export type Dimension = (typeof Dimension)[keyof typeof Dimension] | (string & {});

export const dimensionSchema: EnumSchema<Dimension> = s.enumOf<Dimension>(Dimension);
