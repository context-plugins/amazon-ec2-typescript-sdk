import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApiSchema,
  type InstanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApi,
} from "./instance-metadata-options-response-amazon-elastic-compute-cloud-operations-api.js";

export type ModifyInstanceMetadataOptionsResult = {
  /** The ID of the instance. */
  instanceId?: string;
  instanceMetadataOptions?: InstanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceMetadataOptionsResultSchema: Schema<ModifyInstanceMetadataOptionsResult> =
  s.object<ModifyInstanceMetadataOptionsResult>(
    {
      instanceId: s.optional(s.string()),
      instanceMetadataOptions: s.optional(
        s.lazy(() => instanceMetadataOptionsResponseAmazonElasticComputeCloudOperationsApiSchema),
      ),
      _keysMap: {
        instanceId: "InstanceId",
        instanceMetadataOptions: "InstanceMetadataOptions",
      },
    },
    { additionalProperties: s.json() },
  );
