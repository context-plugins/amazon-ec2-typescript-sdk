import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateRouteServerEndpointRequestSchema,
  type ActionCreateRouteServerEndpointRequest,
} from "../models/action-create-route-server-endpoint-request.js";
import {
  actionDeleteRouteServerEndpointRequestSchema,
  type ActionDeleteRouteServerEndpointRequest,
} from "../models/action-delete-route-server-endpoint-request.js";
import {
  actionDescribeRouteServerEndpointsRequestSchema,
  type ActionDescribeRouteServerEndpointsRequest,
} from "../models/action-describe-route-server-endpoints-request.js";
import type { Servers } from "../servers.js";

export class RouteServerEndpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Route Server Endpoint
   *
   * @remarks
   * Creates a new endpoint for a route server in a specified subnet. A route server endpoint is an
   * Amazon Web Services-managed component inside a subnet that facilitates BGP (Border Gateway
   * Protocol) connections between your route server and your BGP peers. For more information see
   * Dynamic routing in your VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRouteServerEndpoint(
    request: RouteServerEndpointApi.CreateRouteServerEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRouteServerEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateRouteServerEndpointRequestSchema },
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
   * Delete Route Server Endpoint
   *
   * @remarks
   * Deletes the specified route server endpoint. A route server endpoint is an Amazon Web
   * Services-managed component inside a subnet that facilitates BGP (Border Gateway Protocol)
   * connections between your route server and your BGP peers.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteServerEndpoint(
    request: RouteServerEndpointApi.DeleteRouteServerEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRouteServerEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteRouteServerEndpointRequestSchema },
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
   * Describe Route Server Endpoints
   *
   * @remarks
   * Describes one or more route server endpoints. A route server endpoint is an Amazon Web
   * Services-managed component inside a subnet that facilitates BGP (Border Gateway Protocol)
   * connections between your route server and your BGP peers. For more information see Dynamic
   * routing in your VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRouteServerEndpoints(
    request: RouteServerEndpointApi.DescribeRouteServerEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeRouteServerEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeRouteServerEndpointsRequestSchema },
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

export namespace RouteServerEndpointApi {
  export type CreateRouteServerEndpointRequestParams = {
    body2: ActionCreateRouteServerEndpointRequest;
  };

  export type DeleteRouteServerEndpointRequestParams = {
    body2: ActionDeleteRouteServerEndpointRequest;
  };

  export type DescribeRouteServerEndpointsRequestParams = {
    body2: ActionDescribeRouteServerEndpointsRequest;
  };
}
