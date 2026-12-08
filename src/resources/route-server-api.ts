import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateRouteServerRequestSchema,
  type ActionAssociateRouteServerRequest,
} from "../models/action-associate-route-server-request.js";
import {
  actionCreateRouteServerRequestSchema,
  type ActionCreateRouteServerRequest,
} from "../models/action-create-route-server-request.js";
import {
  actionDeleteRouteServerRequestSchema,
  type ActionDeleteRouteServerRequest,
} from "../models/action-delete-route-server-request.js";
import {
  actionDescribeRouteServersRequestSchema,
  type ActionDescribeRouteServersRequest,
} from "../models/action-describe-route-servers-request.js";
import {
  actionDisassociateRouteServerRequestSchema,
  type ActionDisassociateRouteServerRequest,
} from "../models/action-disassociate-route-server-request.js";
import {
  actionModifyRouteServerRequestSchema,
  type ActionModifyRouteServerRequest,
} from "../models/action-modify-route-server-request.js";
import type { Servers } from "../servers.js";

export class RouteServerApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Route Server
   *
   * @remarks
   * Associates a route server with a VPC to enable dynamic route updates. A route server
   * association is the connection established between a route server and a VPC. For more
   * information see Dynamic routing in your VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateRouteServer(
    request: RouteServerApi.AssociateRouteServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateRouteServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAssociateRouteServerRequestSchema }],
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
   * Create Route Server
   *
   * @remarks
   * Creates a new route server to manage dynamic routing in a VPC. Amazon VPC Route Server
   * simplifies routing for traffic between workloads that are deployed within a VPC and its
   * internet gateways. With this feature, VPC Route Server dynamically updates VPC and internet
   * gateway route tables with your preferred IPv4 or IPv6 routes to achieve routing fault tolerance
   * for those workloads. This enables you to automatically reroute traffic within a VPC, which
   * increases the manageability of VPC routing and interoperability with third-party workloads.
   * Route server supports the follow route table types: VPC route tables not associated with
   * subnets Subnet route tables Internet gateway route tables Route server does not support route
   * tables associated with virtual private gateways. To propagate routes into a transit gateway
   * route table, use Transit Gateway Connect. For more information see Dynamic routing in your VPC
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
  createRouteServer(
    request: RouteServerApi.CreateRouteServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRouteServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRouteServerRequestSchema }],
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
   * Delete Route Server
   *
   * @remarks
   * Deletes the specified route server. Amazon VPC Route Server simplifies routing for traffic
   * between workloads that are deployed within a VPC and its internet gateways. With this feature,
   * VPC Route Server dynamically updates VPC and internet gateway route tables with your preferred
   * IPv4 or IPv6 routes to achieve routing fault tolerance for those workloads. This enables you to
   * automatically reroute traffic within a VPC, which increases the manageability of VPC routing
   * and interoperability with third-party workloads. Route server supports the follow route table
   * types: VPC route tables not associated with subnets Subnet route tables Internet gateway route
   * tables Route server does not support route tables associated with virtual private gateways. To
   * propagate routes into a transit gateway route table, use Transit Gateway Connect. For more
   * information see Dynamic routing in your VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteServer(
    request: RouteServerApi.DeleteRouteServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRouteServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRouteServerRequestSchema }],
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
   * Describe Route Servers
   *
   * @remarks
   * Describes one or more route servers. Amazon VPC Route Server simplifies routing for traffic
   * between workloads that are deployed within a VPC and its internet gateways. With this feature,
   * VPC Route Server dynamically updates VPC and internet gateway route tables with your preferred
   * IPv4 or IPv6 routes to achieve routing fault tolerance for those workloads. This enables you to
   * automatically reroute traffic within a VPC, which increases the manageability of VPC routing
   * and interoperability with third-party workloads. Route server supports the follow route table
   * types: VPC route tables not associated with subnets Subnet route tables Internet gateway route
   * tables Route server does not support route tables associated with virtual private gateways. To
   * propagate routes into a transit gateway route table, use Transit Gateway Connect. For more
   * information see Dynamic routing in your VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRouteServers(
    request: RouteServerApi.DescribeRouteServersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeRouteServers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeRouteServersRequestSchema }],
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
   * Disassociate Route Server
   *
   * @remarks
   * Disassociates a route server from a VPC. A route server association is the connection
   * established between a route server and a VPC. For more information see Dynamic routing in your
   * VPC with VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateRouteServer(
    request: RouteServerApi.DisassociateRouteServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateRouteServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDisassociateRouteServerRequestSchema }],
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
   * Modify Route Server
   *
   * @remarks
   * Modifies the configuration of an existing route server. Amazon VPC Route Server simplifies
   * routing for traffic between workloads that are deployed within a VPC and its internet gateways.
   * With this feature, VPC Route Server dynamically updates VPC and internet gateway route tables
   * with your preferred IPv4 or IPv6 routes to achieve routing fault tolerance for those workloads.
   * This enables you to automatically reroute traffic within a VPC, which increases the
   * manageability of VPC routing and interoperability with third-party workloads. Route server
   * supports the follow route table types: VPC route tables not associated with subnets Subnet
   * route tables Internet gateway route tables Route server does not support route tables
   * associated with virtual private gateways. To propagate routes into a transit gateway route
   * table, use Transit Gateway Connect. For more information see Dynamic routing in your VPC with
   * VPC Route Server in the Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyRouteServer(
    request: RouteServerApi.ModifyRouteServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyRouteServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyRouteServerRequestSchema }],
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

export namespace RouteServerApi {
  export type AssociateRouteServerRequestParams = {
    body2: ActionAssociateRouteServerRequest;
  };

  export type CreateRouteServerRequestParams = {
    body2: ActionCreateRouteServerRequest;
  };

  export type DeleteRouteServerRequestParams = {
    body2: ActionDeleteRouteServerRequest;
  };

  export type DescribeRouteServersRequestParams = {
    body2: ActionDescribeRouteServersRequest;
  };

  export type DisassociateRouteServerRequestParams = {
    body2: ActionDisassociateRouteServerRequest;
  };

  export type ModifyRouteServerRequestParams = {
    body2: ActionModifyRouteServerRequest;
  };
}
