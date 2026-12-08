import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The previous state of the EC2 Fleet. */
export const PreviousFleetStateAmazonElasticComputeCloudFleetApi = {
  Submitted: "submitted",
  Active: "active",
  Deleted: "deleted",
  Failed: "failed",
  DeletedRunning: "deleted_running",
  DeletedTerminating: "deleted_terminating",
  Modifying: "modifying",
} as const;
export type PreviousFleetStateAmazonElasticComputeCloudFleetApi =
  | (typeof PreviousFleetStateAmazonElasticComputeCloudFleetApi)[keyof typeof PreviousFleetStateAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const previousFleetStateAmazonElasticComputeCloudFleetApiSchema: EnumSchema<PreviousFleetStateAmazonElasticComputeCloudFleetApi> =
  s.enumOf<PreviousFleetStateAmazonElasticComputeCloudFleetApi>(
    PreviousFleetStateAmazonElasticComputeCloudFleetApi,
  );
