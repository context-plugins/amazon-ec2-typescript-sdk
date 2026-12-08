import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayConnectPeerRequestSchema,
  type ActionCreateTransitGatewayConnectPeerRequest,
} from "../models/action-create-transit-gateway-connect-peer-request.js";
import {
  actionDeleteTransitGatewayConnectPeerRequestSchema,
  type ActionDeleteTransitGatewayConnectPeerRequest,
} from "../models/action-delete-transit-gateway-connect-peer-request.js";
import {
  actionDescribeTransitGatewayConnectPeersRequestSchema,
  type ActionDescribeTransitGatewayConnectPeersRequest,
} from "../models/action-describe-transit-gateway-connect-peers-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayConnectPeerApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Connect Peer
   *
   * @remarks
   * Creates a Connect peer for a specified transit gateway Connect attachment between a transit
   * gateway and an appliance. The peer address and transit gateway address must be the same IP
   * address family (IPv4 or IPv6). For more information, see Connect peers in the Amazon Web
   * Services Transit Gateways Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayConnectPeer(
    request: TransitGatewayConnectPeerApi.CreateTransitGatewayConnectPeerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayConnectPeer"),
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
              schema: actionCreateTransitGatewayConnectPeerRequestSchema,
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
   * Delete Transit Gateway Connect Peer
   *
   * @remarks
   * Deletes the specified Connect peer.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayConnectPeer(
    request: TransitGatewayConnectPeerApi.DeleteTransitGatewayConnectPeerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayConnectPeer"),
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
              schema: actionDeleteTransitGatewayConnectPeerRequestSchema,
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
   * Describe Transit Gateway Connect Peers
   *
   * @remarks
   * Describes one or more Connect peers.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayConnectPeers(
    request: TransitGatewayConnectPeerApi.DescribeTransitGatewayConnectPeersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayConnectPeers"),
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
              schema: actionDescribeTransitGatewayConnectPeersRequestSchema,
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

export namespace TransitGatewayConnectPeerApi {
  export type CreateTransitGatewayConnectPeerRequestParams = {
    body2: ActionCreateTransitGatewayConnectPeerRequest;
  };

  export type DeleteTransitGatewayConnectPeerRequestParams = {
    body2: ActionDeleteTransitGatewayConnectPeerRequest;
  };

  export type DescribeTransitGatewayConnectPeersRequestParams = {
    body2: ActionDescribeTransitGatewayConnectPeersRequest;
  };
}
