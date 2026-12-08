import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLocalGatewayRouteRequestSchema,
  type ActionCreateLocalGatewayRouteRequest,
} from "../models/action-create-local-gateway-route-request.js";
import {
  actionDeleteLocalGatewayRouteRequestSchema,
  type ActionDeleteLocalGatewayRouteRequest,
} from "../models/action-delete-local-gateway-route-request.js";
import {
  actionModifyLocalGatewayRouteRequestSchema,
  type ActionModifyLocalGatewayRouteRequest,
} from "../models/action-modify-local-gateway-route-request.js";
import {
  actionSearchLocalGatewayRoutesRequestSchema,
  type ActionSearchLocalGatewayRoutesRequest,
} from "../models/action-search-local-gateway-routes-request.js";
import type { Servers } from "../servers.js";

export class LocalGatewayRouteApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Local Gateway Route
   *
   * @remarks
   * Creates a static route for the specified local gateway route table. You must specify one of the
   * following targets: LocalGatewayVirtualInterfaceGroupId NetworkInterfaceId
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocalGatewayRoute(
    request: LocalGatewayRouteApi.CreateLocalGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLocalGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateLocalGatewayRouteRequestSchema }],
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
   * Delete Local Gateway Route
   *
   * @remarks
   * Deletes the specified route from the specified local gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocalGatewayRoute(
    request: LocalGatewayRouteApi.DeleteLocalGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLocalGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteLocalGatewayRouteRequestSchema }],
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
   * Modify Local Gateway Route
   *
   * @remarks
   * Modifies the specified local gateway route.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyLocalGatewayRoute(
    request: LocalGatewayRouteApi.ModifyLocalGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyLocalGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyLocalGatewayRouteRequestSchema }],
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
   * Search Local Gateway Routes
   *
   * @remarks
   * Searches for routes in the specified local gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchLocalGatewayRoutes(
    request: LocalGatewayRouteApi.SearchLocalGatewayRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SearchLocalGatewayRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionSearchLocalGatewayRoutesRequestSchema },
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

export namespace LocalGatewayRouteApi {
  export type CreateLocalGatewayRouteRequestParams = {
    body2: ActionCreateLocalGatewayRouteRequest;
  };

  export type DeleteLocalGatewayRouteRequestParams = {
    body2: ActionDeleteLocalGatewayRouteRequest;
  };

  export type ModifyLocalGatewayRouteRequestParams = {
    body2: ActionModifyLocalGatewayRouteRequest;
  };

  export type SearchLocalGatewayRoutesRequestParams = {
    body2: ActionSearchLocalGatewayRoutesRequest;
  };
}
