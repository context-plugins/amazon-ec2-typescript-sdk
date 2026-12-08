import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event code. */
export const CodeAmazonElasticComputeCloudInstancesApi = {
  InstanceReboot: "instance-reboot",
  SystemReboot: "system-reboot",
  SystemMaintenance: "system-maintenance",
  InstanceRetirement: "instance-retirement",
  InstanceStop: "instance-stop",
} as const;
export type CodeAmazonElasticComputeCloudInstancesApi =
  | (typeof CodeAmazonElasticComputeCloudInstancesApi)[keyof typeof CodeAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const codeAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<CodeAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<CodeAmazonElasticComputeCloudInstancesApi>(CodeAmazonElasticComputeCloudInstancesApi);
