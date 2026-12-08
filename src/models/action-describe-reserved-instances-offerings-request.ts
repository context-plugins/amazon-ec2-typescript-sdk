import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import {
  instanceTenancyVariantVharjsSchema,
  type InstanceTenancyVariantVharjs,
} from "./instance-tenancy-variant-vharjs.js";
import {
  instanceTypeVariantNxayrnSchema,
  type InstanceTypeVariantNxayrn,
} from "./instance-type-variant-nxayrn.js";
import { offeringClassSchema, type OfferingClass } from "./offering-class.js";
import { offeringTypeSchema, type OfferingType } from "./offering-type.js";
import { productDescriptionSchema, type ProductDescription } from "./product-description.js";

export type ActionDescribeReservedInstancesOfferingsRequest = {
  /** @default "DescribeReservedInstancesOfferings" */
  action?: "DescribeReservedInstancesOfferings";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The Availability Zone in which the Reserved Instance can be used. Either AvailabilityZone or
   * AvailabilityZoneId can be specified, but not both.
   */
  availabilityZone?: string;
  /** Include Reserved Instance Marketplace offerings in the response. */
  includeMarketplace?: boolean;
  /**
   * The instance type that the reservation will cover (for example, m1.small). For more
   * information, see Amazon EC2 instance types in the Amazon EC2 User Guide.
   */
  instanceType?: InstanceTypeVariantNxayrn;
  /**
   * The maximum duration (in seconds) to filter when searching for offerings. Default: 94608000 (3
   * years)
   */
  maxDuration?: number;
  /** The maximum number of instances to filter when searching for offerings. Default: 20 */
  maxInstanceCount?: number;
  /**
   * The minimum duration (in seconds) to filter when searching for offerings. Default: 2592000 (1
   * month)
   */
  minDuration?: number;
  /** The offering class of the Reserved Instance. Can be standard or convertible. */
  offeringClass?: OfferingClass;
  /**
   * The Reserved Instance product platform description. Instances that include (Amazon VPC) in the
   * description are for use with Amazon VPC.
   */
  productDescription?: ProductDescription;
  /** One or more Reserved Instances offering IDs. */
  reservedInstancesOfferingIds?: string[];
  /**
   * The ID of the Availability Zone. Either AvailabilityZone or AvailabilityZoneId can be
   * specified, but not both.
   */
  availabilityZoneId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters. availability-zone - The Availability Zone where the Reserved Instance can
   * be used. availability-zone-id - The ID of the Availability Zone where the Reserved Instance can
   * be used. duration - The duration of the Reserved Instance (for example, one year or three
   * years), in seconds (31536000 | 94608000). fixed-price - The purchase price of the Reserved
   * Instance (for example, 9800.0). instance-type - The instance type that is covered by the
   * reservation. marketplace - Set to true to show only Reserved Instance Marketplace offerings.
   * When this filter is not used, which is the def
   */
  filters?: Filter[];
  /**
   * The tenancy of the instances covered by the reservation. A Reserved Instance with a tenancy of
   * dedicated is applied to instances that run in a VPC on single-tenant hardware (i.e., Dedicated
   * Instances). Important: The host value cannot be used with this parameter. Use the default or
   * dedicated values only. Default: default
   */
  instanceTenancy?: InstanceTenancyVariantVharjs;
  /**
   * The Reserved Instance offering type. If you are using tools that predate the 2011-11-01 API
   * version, you only have access to the Medium Utilization Reserved Instance offering type.
   */
  offeringType?: OfferingType;
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * of the initial request can be seen by sending another request with the returned NextToken
   * value. The maximum is 100. Default: 100
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeReservedInstancesOfferingsRequestSchema: Schema<ActionDescribeReservedInstancesOfferingsRequest> =
  s.object<ActionDescribeReservedInstancesOfferingsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeReservedInstancesOfferings"),
        "DescribeReservedInstancesOfferings",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      availabilityZone: s.optional(s.string()),
      includeMarketplace: s.optional(s.boolean()),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantNxayrnSchema)),
      maxDuration: s.optional(s.int()),
      maxInstanceCount: s.optional(s.int()),
      minDuration: s.optional(s.int()),
      offeringClass: s.optional(s.lazy(() => offeringClassSchema)),
      productDescription: s.optional(s.lazy(() => productDescriptionSchema)),
      reservedInstancesOfferingIds: s.optional(s.array(s.string())),
      availabilityZoneId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      instanceTenancy: s.optional(s.lazy(() => instanceTenancyVariantVharjsSchema)),
      offeringType: s.optional(s.lazy(() => offeringTypeSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        availabilityZone: "AvailabilityZone",
        includeMarketplace: "IncludeMarketplace",
        instanceType: "InstanceType",
        maxDuration: "MaxDuration",
        maxInstanceCount: "MaxInstanceCount",
        minDuration: "MinDuration",
        offeringClass: "OfferingClass",
        productDescription: "ProductDescription",
        reservedInstancesOfferingIds: "ReservedInstancesOfferingIds",
        availabilityZoneId: "AvailabilityZoneId",
        dryRun: "DryRun",
        filters: "Filters",
        instanceTenancy: "InstanceTenancy",
        offeringType: "OfferingType",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
