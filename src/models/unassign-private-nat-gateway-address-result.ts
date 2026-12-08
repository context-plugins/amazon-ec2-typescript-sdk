import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  natGatewayAddressAmazonElasticComputeCloudOperationsApiSchema,
  type NatGatewayAddressAmazonElasticComputeCloudOperationsApi,
} from "./nat-gateway-address-amazon-elastic-compute-cloud-operations-api.js";

export type UnassignPrivateNatGatewayAddressResult = {
  /** The ID of the NAT gateway. */
  natGatewayId?: string;
  /** Information about the NAT gateway IP addresses. */
  natGatewayAddresses?: NatGatewayAddressAmazonElasticComputeCloudOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unassignPrivateNatGatewayAddressResultSchema: Schema<UnassignPrivateNatGatewayAddressResult> =
  s.object<UnassignPrivateNatGatewayAddressResult>(
    {
      natGatewayId: s.optional(s.string()),
      natGatewayAddresses: s.optional(
        s.array(s.lazy(() => natGatewayAddressAmazonElasticComputeCloudOperationsApiSchema)),
      ),
      _keysMap: {
        natGatewayId: "NatGatewayId",
        natGatewayAddresses: "NatGatewayAddresses",
      },
    },
    { additionalProperties: s.json() },
  );
