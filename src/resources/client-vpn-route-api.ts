import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateClientVpnRouteRequestSchema,
  type ActionCreateClientVpnRouteRequest,
} from "../models/action-create-client-vpn-route-request.js";
import {
  actionDeleteClientVpnRouteRequestSchema,
  type ActionDeleteClientVpnRouteRequest,
} from "../models/action-delete-client-vpn-route-request.js";
import {
  actionDescribeClientVpnRoutesRequestSchema,
  type ActionDescribeClientVpnRoutesRequest,
} from "../models/action-describe-client-vpn-routes-request.js";
import type { Servers } from "../servers.js";

export class ClientVpnRouteApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Client Vpn Route
   *
   * @remarks
   * Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table
   * that describes the available destination network routes. Each route in the route table
   * specifies the path for traﬃc to speciﬁc resources or networks.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createClientVpnRoute(
    request: ClientVpnRouteApi.CreateClientVpnRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateClientVpnRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateClientVpnRouteRequestSchema }],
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
   * Delete Client Vpn Route
   *
   * @remarks
   * Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added
   * using the CreateClientVpnRoute action. You cannot delete routes that were automatically added
   * when associating a subnet. To remove routes that have been automatically added, disassociate
   * the target subnet from the Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteClientVpnRoute(
    request: ClientVpnRouteApi.DeleteClientVpnRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteClientVpnRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteClientVpnRouteRequestSchema }],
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
   * Describe Client Vpn Routes
   *
   * @remarks
   * Describes the routes for the specified Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClientVpnRoutes(
    request: ClientVpnRouteApi.DescribeClientVpnRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeClientVpnRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeClientVpnRoutesRequestSchema }],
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

export namespace ClientVpnRouteApi {
  export type CreateClientVpnRouteRequestParams = {
    body2: ActionCreateClientVpnRouteRequest;
  };

  export type DeleteClientVpnRouteRequestParams = {
    body2: ActionDeleteClientVpnRouteRequest;
  };

  export type DescribeClientVpnRoutesRequestParams = {
    body2: ActionDescribeClientVpnRoutesRequest;
  };
}
