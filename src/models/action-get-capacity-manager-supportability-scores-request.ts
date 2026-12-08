import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityUnitSchema, type CapacityUnit } from "./capacity-unit.js";
import {
  instanceRequirementsWithMetadataRequestSchema,
  type InstanceRequirementsWithMetadataRequest,
} from "./instance-requirements-with-metadata-request.js";
import {
  marketTypeAmazonElasticComputeCloudOperationsApiSchema,
  type MarketTypeAmazonElasticComputeCloudOperationsApi,
} from "./market-type-amazon-elastic-compute-cloud-operations-api.js";

export type ActionGetCapacityManagerSupportabilityScoresRequest = {
  /** @default "GetCapacityManagerSupportabilityScores" */
  action?: "GetCapacityManagerSupportabilityScores";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The capacity market to score. */
  marketType: MarketTypeAmazonElasticComputeCloudOperationsApi;
  /**
   * The amount of capacity that you need, in the unit that you specify for CapacityUnit. Each score
   * is relative to this amount.
   */
  capacityAmount: number;
  /** The unit for CapacityAmount. */
  capacityUnit: CapacityUnit;
  /**
   * The IDs of the Availability Zones to score, such as use1-az1. You can specify Availability
   * Zones in different Regions. You can specify up to 10 Availability Zones.
   */
  capacityAvailabilityZoneIds: string[];
  /**
   * The instance types to score. You can specify up to 50 instance types. Specify either
   * InstanceTypes or InstanceRequirementsWithMetadata, but not both.
   */
  instanceTypes?: string[];
  instanceRequirementsWithMetadata?: InstanceRequirementsWithMetadataRequest;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetCapacityManagerSupportabilityScoresRequestSchema: Schema<ActionGetCapacityManagerSupportabilityScoresRequest> =
  s.object<ActionGetCapacityManagerSupportabilityScoresRequest>(
    {
      action: s.defaulted(
        s.literal("GetCapacityManagerSupportabilityScores"),
        "GetCapacityManagerSupportabilityScores",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      marketType: marketTypeAmazonElasticComputeCloudOperationsApiSchema,
      capacityAmount: s.int(),
      capacityUnit: capacityUnitSchema,
      capacityAvailabilityZoneIds: s.array(s.string()),
      instanceTypes: s.optional(s.array(s.string())),
      instanceRequirementsWithMetadata: s.optional(
        s.lazy(() => instanceRequirementsWithMetadataRequestSchema),
      ),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        marketType: "MarketType",
        capacityAmount: "CapacityAmount",
        capacityUnit: "CapacityUnit",
        capacityAvailabilityZoneIds: "CapacityAvailabilityZoneIds",
        instanceTypes: "InstanceTypes",
        instanceRequirementsWithMetadata: "InstanceRequirementsWithMetadata",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
