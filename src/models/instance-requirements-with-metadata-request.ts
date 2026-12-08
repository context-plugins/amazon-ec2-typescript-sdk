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

export type InstanceRequirementsWithMetadataRequest = {
  /** The architecture type. */
  architectureTypes?: ArchitectureType[];
  /** The virtualization type. */
  virtualizationTypes?: VirtualizationTypeAmazonElasticComputeCloudOperationsApi[];
  instanceRequirements?: InstanceRequirementsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRequirementsWithMetadataRequestSchema: Schema<InstanceRequirementsWithMetadataRequest> =
  s.object<InstanceRequirementsWithMetadataRequest>(
    {
      architectureTypes: s.optional(s.array(s.lazy(() => architectureTypeSchema))),
      virtualizationTypes: s.optional(
        s.array(s.lazy(() => virtualizationTypeAmazonElasticComputeCloudOperationsApiSchema)),
      ),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsRequestSchema)),
      _keysMap: {
        architectureTypes: "ArchitectureTypes",
        virtualizationTypes: "VirtualizationTypes",
        instanceRequirements: "InstanceRequirements",
      },
    },
    { additionalProperties: s.json() },
  );
