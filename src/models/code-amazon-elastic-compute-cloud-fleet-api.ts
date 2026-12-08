import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeAmazonElasticComputeCloudFleetApi = {
  FleetIdDoesNotExist: "fleetIdDoesNotExist",
  FleetIdMalformed: "fleetIdMalformed",
  FleetNotInDeletableState: "fleetNotInDeletableState",
  UnexpectedError: "unexpectedError",
} as const;
export type CodeAmazonElasticComputeCloudFleetApi =
  | (typeof CodeAmazonElasticComputeCloudFleetApi)[keyof typeof CodeAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const codeAmazonElasticComputeCloudFleetApiSchema: EnumSchema<CodeAmazonElasticComputeCloudFleetApi> =
  s.enumOf<CodeAmazonElasticComputeCloudFleetApi>(CodeAmazonElasticComputeCloudFleetApi);
