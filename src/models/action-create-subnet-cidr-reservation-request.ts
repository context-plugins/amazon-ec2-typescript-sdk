import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservationTypeAmazonElasticComputeCloudSubnetCidrReservationApiSchema,
  type ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi,
} from "./reservation-type-amazon-elastic-compute-cloud-subnet-cidr-reservation-api.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSubnetCidrReservationRequest = {
  /** @default "CreateSubnetCidrReservation" */
  action?: "CreateSubnetCidrReservation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the subnet. */
  subnetId: string;
  /** The IPv4 or IPV6 CIDR range to reserve. */
  cidr: string;
  /**
   * The type of reservation. The reservation type determines how the reserved IP addresses are
   * assigned to resources. prefix - Amazon Web Services assigns the reserved IP addresses to
   * network interfaces. explicit - You assign the reserved IP addresses to network interfaces.
   */
  reservationType: ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi;
  /** The description to assign to the subnet CIDR reservation. */
  description?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to assign to the subnet CIDR reservation. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSubnetCidrReservationRequestSchema: Schema<ActionCreateSubnetCidrReservationRequest> =
  s.object<ActionCreateSubnetCidrReservationRequest>(
    {
      action: s.defaulted(s.literal("CreateSubnetCidrReservation"), "CreateSubnetCidrReservation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      subnetId: s.string(),
      cidr: s.string(),
      reservationType: reservationTypeAmazonElasticComputeCloudSubnetCidrReservationApiSchema,
      description: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        subnetId: "SubnetId",
        cidr: "Cidr",
        reservationType: "ReservationType",
        description: "Description",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
