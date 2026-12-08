import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceRequirementsWithMetadataRequestSchema,
  type InstanceRequirementsWithMetadataRequest,
} from "./instance-requirements-with-metadata-request.js";
import {
  targetCapacityUnitTypeTargetCapacitySpecificationSchema,
  type TargetCapacityUnitTypeTargetCapacitySpecification,
} from "./target-capacity-unit-type-target-capacity-specification.js";

export type ActionGetSpotPlacementScoresRequest = {
  /** @default "GetSpotPlacementScores" */
  action?: "GetSpotPlacementScores";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The instance types. We recommend that you specify at least three instance types. If you specify
   * one or two instance types, or specify variations of a single instance type (for example, an
   * m3.xlarge with and without instance storage), the returned placement score will always be low.
   * If you specify InstanceTypes, you can't specify InstanceRequirementsWithMetadata.
   */
  instanceTypes?: string[];
  /** The target capacity. */
  targetCapacity: number;
  /** The unit for the target capacity. */
  targetCapacityUnitType?: TargetCapacityUnitTypeTargetCapacitySpecification;
  /**
   * Specify true so that the response returns a list of scored Availability Zones. Otherwise, the
   * response returns a list of scored Regions. A list of scored Availability Zones is useful if you
   * want to launch all of your Spot capacity into a single Availability Zone.
   */
  singleAvailabilityZone?: boolean;
  /**
   * The Regions used to narrow down the list of Regions to be scored. Enter the Region code, for
   * example, us-east-1.
   */
  regionNames?: string[];
  instanceRequirementsWithMetadata?: InstanceRequirementsWithMetadataRequest;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * Specify true so that the response returns scores that include Local Zones. Otherwise, the
   * response ignores Local Zones. When you request regional scores, Local Zone capacity counts
   * toward its parent Region.
   */
  includeLocalZones?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetSpotPlacementScoresRequestSchema: Schema<ActionGetSpotPlacementScoresRequest> =
  s.object<ActionGetSpotPlacementScoresRequest>(
    {
      action: s.defaulted(s.literal("GetSpotPlacementScores"), "GetSpotPlacementScores"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceTypes: s.optional(s.array(s.string())),
      targetCapacity: s.int(),
      targetCapacityUnitType: s.optional(
        s.lazy(() => targetCapacityUnitTypeTargetCapacitySpecificationSchema),
      ),
      singleAvailabilityZone: s.optional(s.boolean()),
      regionNames: s.optional(s.array(s.string())),
      instanceRequirementsWithMetadata: s.optional(
        s.lazy(() => instanceRequirementsWithMetadataRequestSchema),
      ),
      dryRun: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      includeLocalZones: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceTypes: "InstanceTypes",
        targetCapacity: "TargetCapacity",
        targetCapacityUnitType: "TargetCapacityUnitType",
        singleAvailabilityZone: "SingleAvailabilityZone",
        regionNames: "RegionNames",
        instanceRequirementsWithMetadata: "InstanceRequirementsWithMetadata",
        dryRun: "DryRun",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        includeLocalZones: "IncludeLocalZones",
      },
    },
    { additionalProperties: s.json() },
  );
