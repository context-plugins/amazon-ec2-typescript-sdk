import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateRouteServerPeerRequestSchema,
  type ActionCreateRouteServerPeerRequest,
} from "../models/action-create-route-server-peer-request.js";
import {
  actionDeleteRouteServerPeerRequestSchema,
  type ActionDeleteRouteServerPeerRequest,
} from "../models/action-delete-route-server-peer-request.js";
import {
  actionDescribeRouteServerPeersRequestSchema,
  type ActionDescribeRouteServerPeersRequest,
} from "../models/action-describe-route-server-peers-request.js";
import type { Servers } from "../servers.js";

export class RouteServerPeerApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Route Server Peer
   *
   * @remarks
   * Creates a new BGP peer for a specified route server endpoint. A route server peer is a session
   * between a route server endpoint and the device deployed in Amazon Web Services (such as a
   * firewall appliance or other network security function running on an EC2 instance). The device
   * must meet these requirements: Have an elastic network interface in the VPC Support BGP (Border
   * Gateway Protocol) Can initiate BGP sessions For more information see Dynamic routing in your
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
  createRouteServerPeer(
    request: RouteServerPeerApi.CreateRouteServerPeerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRouteServerPeer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRouteServerPeerRequestSchema }],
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
   * Delete Route Server Peer
   *
   * @remarks
   * Deletes the specified BGP peer from a route server. A route server peer is a session between a
   * route server endpoint and the device deployed in Amazon Web Services (such as a firewall
   * appliance or other network security function running on an EC2 instance). The device must meet
   * these requirements: Have an elastic network interface in the VPC Support BGP (Border Gateway
   * Protocol) Can initiate BGP sessions
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRouteServerPeer(
    request: RouteServerPeerApi.DeleteRouteServerPeerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRouteServerPeer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRouteServerPeerRequestSchema }],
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
   * Describe Route Server Peers
   *
   * @remarks
   * Describes one or more route server peers. A route server peer is a session between a route
   * server endpoint and the device deployed in Amazon Web Services (such as a firewall appliance or
   * other network security function running on an EC2 instance). The device must meet these
   * requirements: Have an elastic network interface in the VPC Support BGP (Border Gateway
   * Protocol) Can initiate BGP sessions For more information see Dynamic routing in your VPC with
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
  describeRouteServerPeers(
    request: RouteServerPeerApi.DescribeRouteServerPeersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeRouteServerPeers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeRouteServerPeersRequestSchema },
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

export namespace RouteServerPeerApi {
  export type CreateRouteServerPeerRequestParams = {
    body2: ActionCreateRouteServerPeerRequest;
  };

  export type DeleteRouteServerPeerRequestParams = {
    body2: ActionDeleteRouteServerPeerRequest;
  };

  export type DescribeRouteServerPeersRequestParams = {
    body2: ActionDescribeRouteServerPeersRequest;
  };
}
