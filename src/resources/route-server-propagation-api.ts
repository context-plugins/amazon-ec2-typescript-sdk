import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDisableRouteServerPropagationRequestSchema,
  type ActionDisableRouteServerPropagationRequest,
} from "../models/action-disable-route-server-propagation-request.js";
import {
  actionEnableRouteServerPropagationRequestSchema,
  type ActionEnableRouteServerPropagationRequest,
} from "../models/action-enable-route-server-propagation-request.js";
import {
  actionGetRouteServerPropagationsRequestSchema,
  type ActionGetRouteServerPropagationsRequest,
} from "../models/action-get-route-server-propagations-request.js";
import type { Servers } from "../servers.js";

export class RouteServerPropagationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Route Server Propagation
   *
   * @remarks
   * Disables route propagation from a route server to a specified route table. When enabled, route
   * server propagation installs the routes in the FIB on the route table you've specified. Route
   * server supports IPv4 and IPv6 route propagation. Amazon VPC Route Server simplifies routing for
   * traffic between workloads that are deployed within a VPC and its internet gateways. With this
   * feature, VPC Route Server dynamically updates VPC and internet gateway route tables with your
   * preferred IPv4 or IPv6 routes to achieve routing fault tolerance for those workloads. This
   * enables you to automatically reroute traffic within a VPC, which increases the manageability of
   * VPC routing and interoperability with third-party workloads. Route server supports the follow
   * route table types: VPC route tables not associated with subnets Subnet route tables Internet
   * gateway route tables Route server does not support route tables associated with virtual private
   * gateways. To propagate routes into a transit gateway route table, use Transit Gateway Connect.
   * For more information see Dynamic routing in your VPC with VPC Route Server in the Amazon VPC
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableRouteServerPropagation(
    request: RouteServerPropagationApi.DisableRouteServerPropagationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableRouteServerPropagation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableRouteServerPropagationRequestSchema },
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
   * Enable Route Server Propagation
   *
   * @remarks
   * Defines which route tables the route server can update with routes. When enabled, route server
   * propagation installs the routes in the FIB on the route table you've specified. Route server
   * supports IPv4 and IPv6 route propagation. For more information see Dynamic routing in your VPC
   * with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableRouteServerPropagation(
    request: RouteServerPropagationApi.EnableRouteServerPropagationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableRouteServerPropagation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableRouteServerPropagationRequestSchema },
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
   * Get Route Server Propagations
   *
   * @remarks
   * Gets information about the route propagations for the specified route server. When enabled,
   * route server propagation installs the routes in the FIB on the route table you've specified.
   * Route server supports IPv4 and IPv6 route propagation. Amazon VPC Route Server simplifies
   * routing for traffic between workloads that are deployed within a VPC and its internet gateways.
   * With this feature, VPC Route Server dynamically updates VPC and internet gateway route tables
   * with your preferred IPv4 or IPv6 routes to achieve routing fault tolerance for those workloads.
   * This enables you to automatically reroute traffic within a VPC, which increases the
   * manageability of VPC routing and interoperability with third-party workloads. Route server
   * supports the follow route table types: VPC route tables not associated with subnets Subnet
   * route tables Internet gateway route tables Route server does not support route tables
   * associated with virtual private gateways. To propagate routes into a transit gateway route
   * table, use Transit Gateway Connect.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRouteServerPropagations(
    request: RouteServerPropagationApi.GetRouteServerPropagationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetRouteServerPropagations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetRouteServerPropagationsRequestSchema },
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

export namespace RouteServerPropagationApi {
  export type DisableRouteServerPropagationRequestParams = {
    body2: ActionDisableRouteServerPropagationRequest;
  };

  export type EnableRouteServerPropagationRequestParams = {
    body2: ActionEnableRouteServerPropagationRequest;
  };

  export type GetRouteServerPropagationsRequestParams = {
    body2: ActionGetRouteServerPropagationsRequest;
  };
}
