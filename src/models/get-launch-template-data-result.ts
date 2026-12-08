import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  responseLaunchTemplateDataAmazonElasticComputeCloudOperationsApiSchema,
  type ResponseLaunchTemplateDataAmazonElasticComputeCloudOperationsApi,
} from "./response-launch-template-data-amazon-elastic-compute-cloud-operations-api.js";

export type GetLaunchTemplateDataResult = {
  launchTemplateData?: ResponseLaunchTemplateDataAmazonElasticComputeCloudOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLaunchTemplateDataResultSchema: Schema<GetLaunchTemplateDataResult> =
  s.object<GetLaunchTemplateDataResult>(
    {
      launchTemplateData: s.optional(
        s.lazy(() => responseLaunchTemplateDataAmazonElasticComputeCloudOperationsApiSchema),
      ),
      _keysMap: {
        launchTemplateData: "LaunchTemplateData",
      },
    },
    { additionalProperties: s.json() },
  );
