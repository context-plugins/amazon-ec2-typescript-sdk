import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudClientVpnRouteApiSchema,
  type CodeAmazonElasticComputeCloudClientVpnRouteApi,
} from "./code-amazon-elastic-compute-cloud-client-vpn-route-api.js";

export type ClientVpnRouteStatus = {
  /** The state of the Client VPN endpoint route. */
  code?: CodeAmazonElasticComputeCloudClientVpnRouteApi;
  /** A message about the status of the Client VPN endpoint route, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnRouteStatusSchema: Schema<ClientVpnRouteStatus> = s.object<ClientVpnRouteStatus>(
  {
    code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudClientVpnRouteApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
