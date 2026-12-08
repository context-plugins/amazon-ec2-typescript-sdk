import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importInstanceVolumeDetailItemSchema,
  type ImportInstanceVolumeDetailItem,
} from "./import-instance-volume-detail-item.js";
import {
  platformAmazonElasticComputeCloudInstancesApiSchema,
  type PlatformAmazonElasticComputeCloudInstancesApi,
} from "./platform-amazon-elastic-compute-cloud-instances-api.js";

export type ImportInstanceTaskDetails = {
  /** A description of the task. */
  description?: string;
  /** The ID of the instance. */
  instanceId?: string;
  /** The instance operating system. */
  platform?: PlatformAmazonElasticComputeCloudInstancesApi;
  /** The volumes. */
  volumes?: ImportInstanceVolumeDetailItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importInstanceTaskDetailsSchema: Schema<ImportInstanceTaskDetails> =
  s.object<ImportInstanceTaskDetails>(
    {
      description: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      platform: s.optional(s.lazy(() => platformAmazonElasticComputeCloudInstancesApiSchema)),
      volumes: s.optional(s.array(s.lazy(() => importInstanceVolumeDetailItemSchema))),
      _keysMap: {
        description: "Description",
        instanceId: "InstanceId",
        platform: "Platform",
        volumes: "Volumes",
      },
    },
    { additionalProperties: s.json() },
  );
