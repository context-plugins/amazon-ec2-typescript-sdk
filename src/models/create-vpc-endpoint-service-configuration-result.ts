import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceConfigurationSchema, type ServiceConfiguration } from "./service-configuration.js";

export type CreateVpcEndpointServiceConfigurationResult = {
  serviceConfiguration?: ServiceConfiguration;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcEndpointServiceConfigurationResultSchema: Schema<CreateVpcEndpointServiceConfigurationResult> =
  s.object<CreateVpcEndpointServiceConfigurationResult>(
    {
      serviceConfiguration: s.optional(s.lazy(() => serviceConfigurationSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        serviceConfiguration: "ServiceConfiguration",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
