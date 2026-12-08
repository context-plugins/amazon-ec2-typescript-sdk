import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateClientVpnEndpointRequestSchema,
  type ActionCreateClientVpnEndpointRequest,
} from "../models/action-create-client-vpn-endpoint-request.js";
import {
  actionDeleteClientVpnEndpointRequestSchema,
  type ActionDeleteClientVpnEndpointRequest,
} from "../models/action-delete-client-vpn-endpoint-request.js";
import {
  actionDescribeClientVpnEndpointsRequestSchema,
  type ActionDescribeClientVpnEndpointsRequest,
} from "../models/action-describe-client-vpn-endpoints-request.js";
import {
  actionModifyClientVpnEndpointRequestSchema,
  type ActionModifyClientVpnEndpointRequest,
} from "../models/action-modify-client-vpn-endpoint-request.js";
import type { Servers } from "../servers.js";

export class ClientVpnEndpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Client Vpn Endpoint
   *
   * @remarks
   * Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure
   * to enable and manage client VPN sessions. It is the destination endpoint at which all client
   * VPN sessions are terminated.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createClientVpnEndpoint(
    request: ClientVpnEndpointApi.CreateClientVpnEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateClientVpnEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateClientVpnEndpointRequestSchema }],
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
   * Delete Client Vpn Endpoint
   *
   * @remarks
   * Deletes the specified Client VPN endpoint. You must disassociate all target networks before you
   * can delete a Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteClientVpnEndpoint(
    request: ClientVpnEndpointApi.DeleteClientVpnEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteClientVpnEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteClientVpnEndpointRequestSchema }],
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
   * Describe Client Vpn Endpoints
   *
   * @remarks
   * Describes one or more Client VPN endpoints in the account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClientVpnEndpoints(
    request: ClientVpnEndpointApi.DescribeClientVpnEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeClientVpnEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeClientVpnEndpointsRequestSchema },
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
   * Modify Client Vpn Endpoint
   *
   * @remarks
   * Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client
   * connections.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyClientVpnEndpoint(
    request: ClientVpnEndpointApi.ModifyClientVpnEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyClientVpnEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyClientVpnEndpointRequestSchema }],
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

export namespace ClientVpnEndpointApi {
  export type CreateClientVpnEndpointRequestParams = {
    body2: ActionCreateClientVpnEndpointRequest;
  };

  export type DeleteClientVpnEndpointRequestParams = {
    body2: ActionDeleteClientVpnEndpointRequest;
  };

  export type DescribeClientVpnEndpointsRequestParams = {
    body2: ActionDescribeClientVpnEndpointsRequest;
  };

  export type ModifyClientVpnEndpointRequestParams = {
    body2: ActionModifyClientVpnEndpointRequest;
  };
}
