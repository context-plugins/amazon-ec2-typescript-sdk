import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The association's state. */
export const StateAmazonElasticComputeCloudIpamByoasnApi = {
  Disassociated: "disassociated",
  FailedDisassociation: "failed-disassociation",
  FailedAssociation: "failed-association",
  PendingDisassociation: "pending-disassociation",
  PendingAssociation: "pending-association",
  Associated: "associated",
} as const;
export type StateAmazonElasticComputeCloudIpamByoasnApi =
  | (typeof StateAmazonElasticComputeCloudIpamByoasnApi)[keyof typeof StateAmazonElasticComputeCloudIpamByoasnApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamByoasnApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamByoasnApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamByoasnApi>(StateAmazonElasticComputeCloudIpamByoasnApi);
