import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { architectureTypeSchema, type ArchitectureType } from "./architecture-type.js";
import {
  instanceRequirementsRequestSchema,
  type InstanceRequirementsRequest,
} from "./instance-requirements-request.js";
import {
  virtualizationTypeAmazonElasticComputeCloudOperationsApiSchema,
  type VirtualizationTypeAmazonElasticComputeCloudOperationsApi,
} from "./virtualization-type-amazon-elastic-compute-cloud-operations-api.js";

export type ActionGetInstanceTypesFromInstanceRequirementsRequest = {
  /** @default "GetInstanceTypesFromInstanceRequirements" */
  action?: "GetInstanceTypesFromInstanceRequirements";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The processor architecture type. */
  architectureTypes: ArchitectureType[];
  /** The virtualization type. */
  virtualizationTypes: VirtualizationTypeAmazonElasticComputeCloudOperationsApi[];
  instanceRequirements: InstanceRequirementsRequest;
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
  /** Reserved. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetInstanceTypesFromInstanceRequirementsRequestSchema: Schema<ActionGetInstanceTypesFromInstanceRequirementsRequest> =
  s.object<ActionGetInstanceTypesFromInstanceRequirementsRequest>(
    {
      action: s.defaulted(
        s.literal("GetInstanceTypesFromInstanceRequirements"),
        "GetInstanceTypesFromInstanceRequirements",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      architectureTypes: s.array(s.lazy(() => architectureTypeSchema)),
      virtualizationTypes: s.array(
        s.lazy(() => virtualizationTypeAmazonElasticComputeCloudOperationsApiSchema),
      ),
      instanceRequirements: instanceRequirementsRequestSchema,
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      context: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        architectureTypes: "ArchitectureTypes",
        virtualizationTypes: "VirtualizationTypes",
        instanceRequirements: "InstanceRequirements",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        context: "Context",
      },
    },
    { additionalProperties: s.json() },
  );
