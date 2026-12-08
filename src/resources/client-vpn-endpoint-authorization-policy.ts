import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteClientVpnEndpointAuthorizationPolicyRequestSchema,
  type ActionDeleteClientVpnEndpointAuthorizationPolicyRequest,
} from "../models/action-delete-client-vpn-endpoint-authorization-policy-request.js";
import {
  actionGetClientVpnEndpointAuthorizationPolicyRequestSchema,
  type ActionGetClientVpnEndpointAuthorizationPolicyRequest,
} from "../models/action-get-client-vpn-endpoint-authorization-policy-request.js";
import {
  actionModifyClientVpnEndpointAuthorizationPolicyRequestSchema,
  type ActionModifyClientVpnEndpointAuthorizationPolicyRequest,
} from "../models/action-modify-client-vpn-endpoint-authorization-policy-request.js";
import type { Servers } from "../servers.js";

export class ClientVpnEndpointAuthorizationPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Client Vpn Endpoint Authorization Policy
   *
   * @remarks
   * Deletes the authorization policy for a Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteClientVpnEndpointAuthorizationPolicy(
    request: ClientVpnEndpointAuthorizationPolicy.DeleteClientVpnEndpointAuthorizationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteClientVpnEndpointAuthorizationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDeleteClientVpnEndpointAuthorizationPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Client Vpn Endpoint Authorization Policy
   *
   * @remarks
   * Describes the authorization policy for a Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientVpnEndpointAuthorizationPolicy(
    request: ClientVpnEndpointAuthorizationPolicy.GetClientVpnEndpointAuthorizationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetClientVpnEndpointAuthorizationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionGetClientVpnEndpointAuthorizationPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Modify Client Vpn Endpoint Authorization Policy
   *
   * @remarks
   * Creates or updates the authorization policy for a Client VPN endpoint. A Client VPN endpoint
   * can have one authorization policy. If a policy already exists for the endpoint, the values that
   * you specify replace the corresponding values in the existing policy, and values that you do not
   * specify remain unchanged.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyClientVpnEndpointAuthorizationPolicy(
    request: ClientVpnEndpointAuthorizationPolicy.ModifyClientVpnEndpointAuthorizationPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyClientVpnEndpointAuthorizationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyClientVpnEndpointAuthorizationPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ClientVpnEndpointAuthorizationPolicy {
  export type DeleteClientVpnEndpointAuthorizationPolicyRequestParams = {
    body2: ActionDeleteClientVpnEndpointAuthorizationPolicyRequest;
  };

  export type GetClientVpnEndpointAuthorizationPolicyRequestParams = {
    body2: ActionGetClientVpnEndpointAuthorizationPolicyRequest;
  };

  export type ModifyClientVpnEndpointAuthorizationPolicyRequestParams = {
    body2: ActionModifyClientVpnEndpointAuthorizationPolicyRequest;
  };
}
