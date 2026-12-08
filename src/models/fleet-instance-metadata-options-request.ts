import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpEndpointSchema, type HttpEndpoint } from "./http-endpoint.js";
import { httpTokensSchema, type HttpTokens } from "./http-tokens.js";

export type FleetInstanceMetadataOptionsRequest = {
  /**
   * Indicates whether IMDSv2 is required. optional - IMDSv2 is optional, which means that you can
   * use either IMDSv2 or IMDSv1. required - IMDSv2 is required, which means that IMDSv1 is
   * disabled, and you must use IMDSv2.
   */
  httpTokens?: HttpTokens;
  /**
   * The desired HTTP PUT response hop limit for instance metadata requests. The larger the number,
   * the further instance metadata requests can travel. Default: 1 Possible values: Integers from 1
   * to 64
   */
  httpPutResponseHopLimit?: number;
  /**
   * Enables or disables the HTTP metadata endpoint on your instances. enabled - The HTTP metadata
   * endpoint is enabled. disabled - The HTTP metadata endpoint is disabled.
   */
  httpEndpoint?: HttpEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetInstanceMetadataOptionsRequestSchema: Schema<FleetInstanceMetadataOptionsRequest> =
  s.object<FleetInstanceMetadataOptionsRequest>(
    {
      httpTokens: s.optional(s.lazy(() => httpTokensSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointSchema)),
      _keysMap: {
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
