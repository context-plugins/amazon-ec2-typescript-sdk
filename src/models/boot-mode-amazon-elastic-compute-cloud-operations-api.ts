import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The boot mode of the virtual machine. */
export const BootModeAmazonElasticComputeCloudOperationsApi = {
  LegacyBios: "legacy-bios",
  Uefi: "uefi",
  UefiPreferred: "uefi-preferred",
} as const;
export type BootModeAmazonElasticComputeCloudOperationsApi =
  | (typeof BootModeAmazonElasticComputeCloudOperationsApi)[keyof typeof BootModeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const bootModeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<BootModeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<BootModeAmazonElasticComputeCloudOperationsApi>(BootModeAmazonElasticComputeCloudOperationsApi);
