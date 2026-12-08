import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format for the exported image. */
export const DiskImageFormatAmazonElasticComputeCloudOperationsApi = {
  Vmdk: "VMDK",
  Raw: "RAW",
  Vhd: "VHD",
} as const;
export type DiskImageFormatAmazonElasticComputeCloudOperationsApi =
  | (typeof DiskImageFormatAmazonElasticComputeCloudOperationsApi)[keyof typeof DiskImageFormatAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const diskImageFormatAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<DiskImageFormatAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<DiskImageFormatAmazonElasticComputeCloudOperationsApi>(
    DiskImageFormatAmazonElasticComputeCloudOperationsApi,
  );
