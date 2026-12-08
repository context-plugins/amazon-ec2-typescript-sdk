import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code. */
export const CodeAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  LaunchTemplateIdDoesNotExist: "launchTemplateIdDoesNotExist",
  LaunchTemplateIdMalformed: "launchTemplateIdMalformed",
  LaunchTemplateNameDoesNotExist: "launchTemplateNameDoesNotExist",
  LaunchTemplateNameMalformed: "launchTemplateNameMalformed",
  LaunchTemplateVersionDoesNotExist: "launchTemplateVersionDoesNotExist",
  UnexpectedError: "unexpectedError",
} as const;
export type CodeAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof CodeAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof CodeAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const codeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<CodeAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<CodeAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    CodeAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
