import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Limits which service in Amazon Web Services that the pool can be used in. "ec2", for example,
 * allows users to use space for Elastic IP addresses and VPCs.
 */
export const AwsService = {
  Ec2: "ec2",
  GlobalServices: "global-services",
} as const;
export type AwsService = (typeof AwsService)[keyof typeof AwsService] | (string & {});

export const awsServiceSchema: EnumSchema<AwsService> = s.enumOf<AwsService>(AwsService);
