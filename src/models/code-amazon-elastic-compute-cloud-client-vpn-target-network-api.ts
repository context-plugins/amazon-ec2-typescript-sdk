import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the target network association. */
export const CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi = {
  Associating: "associating",
  Associated: "associated",
  AssociationFailed: "association-failed",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
} as const;
export type CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi =
  | (typeof CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi)[keyof typeof CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi]
  | (string & {});

export const codeAmazonElasticComputeCloudClientVpnTargetNetworkApiSchema: EnumSchema<CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi> =
  s.enumOf<CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi>(
    CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi,
  );
