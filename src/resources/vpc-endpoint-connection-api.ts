import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptVpcEndpointConnectionsRequestSchema,
  type ActionAcceptVpcEndpointConnectionsRequest,
} from "../models/action-accept-vpc-endpoint-connections-request.js";
import {
  actionDescribeVpcEndpointConnectionsRequestSchema,
  type ActionDescribeVpcEndpointConnectionsRequest,
} from "../models/action-describe-vpc-endpoint-connections-request.js";
import {
  actionRejectVpcEndpointConnectionsRequestSchema,
  type ActionRejectVpcEndpointConnectionsRequest,
} from "../models/action-reject-vpc-endpoint-connections-request.js";
import type { Servers } from "../servers.js";

export class VpcEndpointConnectionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Vpc Endpoint Connections
   *
   * @remarks
   * Accepts connection requests to your VPC endpoint service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptVpcEndpointConnections(
    request: VpcEndpointConnectionApi.AcceptVpcEndpointConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptVpcEndpointConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAcceptVpcEndpointConnectionsRequestSchema },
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
   * Describe Vpc Endpoint Connections
   *
   * @remarks
   * Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints
   * that are pending your acceptance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpointConnections(
    request: VpcEndpointConnectionApi.DescribeVpcEndpointConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpointConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeVpcEndpointConnectionsRequestSchema },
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
   * Reject Vpc Endpoint Connections
   *
   * @remarks
   * Rejects VPC endpoint connection requests to your VPC endpoint service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectVpcEndpointConnections(
    request: VpcEndpointConnectionApi.RejectVpcEndpointConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectVpcEndpointConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRejectVpcEndpointConnectionsRequestSchema },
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

export namespace VpcEndpointConnectionApi {
  export type AcceptVpcEndpointConnectionsRequestParams = {
    body2: ActionAcceptVpcEndpointConnectionsRequest;
  };

  export type DescribeVpcEndpointConnectionsRequestParams = {
    body2: ActionDescribeVpcEndpointConnectionsRequest;
  };

  export type RejectVpcEndpointConnectionsRequestParams = {
    body2: ActionRejectVpcEndpointConnectionsRequest;
  };
}
