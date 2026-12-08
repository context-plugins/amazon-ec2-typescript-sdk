import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the EC2 Fleet. */
export const CurrentFleetStateAmazonElasticComputeCloudFleetApi = {
  Submitted: "submitted",
  Active: "active",
  Deleted: "deleted",
  Failed: "failed",
  DeletedRunning: "deleted_running",
  DeletedTerminating: "deleted_terminating",
  Modifying: "modifying",
} as const;
export type CurrentFleetStateAmazonElasticComputeCloudFleetApi =
  | (typeof CurrentFleetStateAmazonElasticComputeCloudFleetApi)[keyof typeof CurrentFleetStateAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const currentFleetStateAmazonElasticComputeCloudFleetApiSchema: EnumSchema<CurrentFleetStateAmazonElasticComputeCloudFleetApi> =
  s.enumOf<CurrentFleetStateAmazonElasticComputeCloudFleetApi>(
    CurrentFleetStateAmazonElasticComputeCloudFleetApi,
  );
