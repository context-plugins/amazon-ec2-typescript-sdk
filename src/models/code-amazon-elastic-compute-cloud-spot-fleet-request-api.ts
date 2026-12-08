import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeAmazonElasticComputeCloudSpotFleetRequestApi = {
  FleetRequestIdDoesNotExist: "fleetRequestIdDoesNotExist",
  FleetRequestIdMalformed: "fleetRequestIdMalformed",
  FleetRequestNotInCancellableState: "fleetRequestNotInCancellableState",
  UnexpectedError: "unexpectedError",
} as const;
export type CodeAmazonElasticComputeCloudSpotFleetRequestApi =
  | (typeof CodeAmazonElasticComputeCloudSpotFleetRequestApi)[keyof typeof CodeAmazonElasticComputeCloudSpotFleetRequestApi]
  | (string & {});

export const codeAmazonElasticComputeCloudSpotFleetRequestApiSchema: EnumSchema<CodeAmazonElasticComputeCloudSpotFleetRequestApi> =
  s.enumOf<CodeAmazonElasticComputeCloudSpotFleetRequestApi>(
    CodeAmazonElasticComputeCloudSpotFleetRequestApi,
  );
