import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The route type. */
export const TypeAmazonElasticComputeCloudLocalGatewayRouteApi = {
  Static: "static",
  Propagated: "propagated",
} as const;
export type TypeAmazonElasticComputeCloudLocalGatewayRouteApi =
  | (typeof TypeAmazonElasticComputeCloudLocalGatewayRouteApi)[keyof typeof TypeAmazonElasticComputeCloudLocalGatewayRouteApi]
  | (string & {});

export const typeAmazonElasticComputeCloudLocalGatewayRouteApiSchema: EnumSchema<TypeAmazonElasticComputeCloudLocalGatewayRouteApi> =
  s.enumOf<TypeAmazonElasticComputeCloudLocalGatewayRouteApi>(
    TypeAmazonElasticComputeCloudLocalGatewayRouteApi,
  );
