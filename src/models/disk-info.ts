import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonElasticComputeCloudOperationsApiSchema,
  type TypeAmazonElasticComputeCloudOperationsApi,
} from "./type-amazon-elastic-compute-cloud-operations-api.js";

export type DiskInfo = {
  /** The size of the disk in GB. */
  sizeInGb?: number;
  /** The number of disks with this configuration. */
  count?: number;
  /** The type of disk. */
  type?: TypeAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskInfoSchema: Schema<DiskInfo> = s.object<DiskInfo>(
  {
    sizeInGb: s.optional(s.int()),
    count: s.optional(s.int()),
    type: s.optional(s.lazy(() => typeAmazonElasticComputeCloudOperationsApiSchema)),
    _keysMap: {
      sizeInGb: "SizeInGB",
      count: "Count",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
