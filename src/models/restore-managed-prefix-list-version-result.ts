import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedPrefixListAmazonElasticComputeCloudOperationsApiSchema,
  type ManagedPrefixListAmazonElasticComputeCloudOperationsApi,
} from "./managed-prefix-list-amazon-elastic-compute-cloud-operations-api.js";

export type RestoreManagedPrefixListVersionResult = {
  prefixList?: ManagedPrefixListAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreManagedPrefixListVersionResultSchema: Schema<RestoreManagedPrefixListVersionResult> =
  s.object<RestoreManagedPrefixListVersionResult>(
    {
      prefixList: s.optional(s.lazy(() => managedPrefixListAmazonElasticComputeCloudOperationsApiSchema)),
      _keysMap: {
        prefixList: "PrefixList",
      },
    },
    { additionalProperties: s.json() },
  );
