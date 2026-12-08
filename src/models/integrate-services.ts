import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { athenaIntegrationSchema, type AthenaIntegration } from "./athena-integration.js";

export type IntegrateServices = {
  /** Information about the integration with Amazon Athena. */
  athenaIntegrations?: AthenaIntegration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrateServicesSchema: Schema<IntegrateServices> = s.object<IntegrateServices>(
  {
    athenaIntegrations: s.optional(s.array(s.lazy(() => athenaIntegrationSchema))),
    _keysMap: {
      athenaIntegrations: "AthenaIntegrations",
    },
  },
  { additionalProperties: s.json() },
);
