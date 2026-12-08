import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The association status. */
export const AssociationStatusAmazonElasticComputeCloudOperationsApi = {
  Associated: "associated",
  Disassociated: "disassociated",
} as const;
export type AssociationStatusAmazonElasticComputeCloudOperationsApi =
  | (typeof AssociationStatusAmazonElasticComputeCloudOperationsApi)[keyof typeof AssociationStatusAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const associationStatusAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<AssociationStatusAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<AssociationStatusAmazonElasticComputeCloudOperationsApi>(
    AssociationStatusAmazonElasticComputeCloudOperationsApi,
  );
