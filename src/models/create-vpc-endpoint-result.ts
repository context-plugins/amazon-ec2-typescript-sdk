import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointSchema, type VpcEndpoint } from "./vpc-endpoint.js";

export type CreateVpcEndpointResult = {
  vpcEndpoint?: VpcEndpoint;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcEndpointResultSchema: Schema<CreateVpcEndpointResult> =
  s.object<CreateVpcEndpointResult>(
    {
      vpcEndpoint: s.optional(s.lazy(() => vpcEndpointSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        vpcEndpoint: "VpcEndpoint",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
