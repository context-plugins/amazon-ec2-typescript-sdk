import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The boot mode that was specified by the AMI. If the value is uefi-preferred, the AMI supports
 * both UEFI and Legacy BIOS. The currentInstanceBootMode parameter is the boot mode that is used to
 * boot the instance at launch or start. The operating system contained in the AMI must be
 * configured to support the specified boot mode. For more information, see Boot modes in the Amazon
 * EC2 User Guide.
 */
export const BootModeAmazonElasticComputeCloudInstancesApi = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
  UefiPreferred: "uefi-preferred",
} as const;
export type BootModeAmazonElasticComputeCloudInstancesApi =
  | (typeof BootModeAmazonElasticComputeCloudInstancesApi)[keyof typeof BootModeAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const bootModeAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<BootModeAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<BootModeAmazonElasticComputeCloudInstancesApi>(BootModeAmazonElasticComputeCloudInstancesApi);
