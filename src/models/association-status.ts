import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudClientVpnTargetNetworkApiSchema,
  type CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi,
} from "./code-amazon-elastic-compute-cloud-client-vpn-target-network-api.js";

export type AssociationStatus = {
  /** The state of the target network association. */
  code?: CodeAmazonElasticComputeCloudClientVpnTargetNetworkApi;
  /** A message about the status of the target network association, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associationStatusSchema: Schema<AssociationStatus> = s.object<AssociationStatus>(
  {
    code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudClientVpnTargetNetworkApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
