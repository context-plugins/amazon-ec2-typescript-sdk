import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayRouteRequestSchema,
  type ActionCreateTransitGatewayRouteRequest,
} from "../models/action-create-transit-gateway-route-request.js";
import {
  actionDeleteTransitGatewayRouteRequestSchema,
  type ActionDeleteTransitGatewayRouteRequest,
} from "../models/action-delete-transit-gateway-route-request.js";
import {
  actionExportTransitGatewayRoutesRequestSchema,
  type ActionExportTransitGatewayRoutesRequest,
} from "../models/action-export-transit-gateway-routes-request.js";
import {
  actionSearchTransitGatewayRoutesRequestSchema,
  type ActionSearchTransitGatewayRoutesRequest,
} from "../models/action-search-transit-gateway-routes-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayRouteApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Route
   *
   * @remarks
   * Creates a static route for the specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayRoute(
    request: TransitGatewayRouteApi.CreateTransitGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTransitGatewayRouteRequestSchema },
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
   * Delete Transit Gateway Route
   *
   * @remarks
   * Deletes the specified route from the specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayRoute(
    request: TransitGatewayRouteApi.DeleteTransitGatewayRouteRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayRoute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTransitGatewayRouteRequestSchema },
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
   * Export Transit Gateway Routes
   *
   * @remarks
   * Exports routes from the specified transit gateway route table to the specified S3 bucket. By
   * default, all routes are exported. Alternatively, you can filter by CIDR range. The routes are
   * saved to the specified bucket in a JSON file. For more information, see Export route tables to
   * Amazon S3 in the Amazon Web Services Transit Gateways Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportTransitGatewayRoutes(
    request: TransitGatewayRouteApi.ExportTransitGatewayRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExportTransitGatewayRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionExportTransitGatewayRoutesRequestSchema },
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
   * Search Transit Gateway Routes
   *
   * @remarks
   * Searches for routes in the specified transit gateway route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchTransitGatewayRoutes(
    request: TransitGatewayRouteApi.SearchTransitGatewayRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SearchTransitGatewayRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionSearchTransitGatewayRoutesRequestSchema },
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

export namespace TransitGatewayRouteApi {
  export type CreateTransitGatewayRouteRequestParams = {
    body2: ActionCreateTransitGatewayRouteRequest;
  };

  export type DeleteTransitGatewayRouteRequestParams = {
    body2: ActionDeleteTransitGatewayRouteRequest;
  };

  export type ExportTransitGatewayRoutesRequestParams = {
    body2: ActionExportTransitGatewayRoutesRequest;
  };

  export type SearchTransitGatewayRoutesRequestParams = {
    body2: ActionSearchTransitGatewayRoutesRequest;
  };
}
