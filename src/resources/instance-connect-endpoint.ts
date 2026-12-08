import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateInstanceConnectEndpointRequestSchema,
  type ActionCreateInstanceConnectEndpointRequest,
} from "../models/action-create-instance-connect-endpoint-request.js";
import {
  actionDeleteInstanceConnectEndpointRequestSchema,
  type ActionDeleteInstanceConnectEndpointRequest,
} from "../models/action-delete-instance-connect-endpoint-request.js";
import {
  actionDescribeInstanceConnectEndpointsRequestSchema,
  type ActionDescribeInstanceConnectEndpointsRequest,
} from "../models/action-describe-instance-connect-endpoints-request.js";
import {
  actionModifyInstanceConnectEndpointRequestSchema,
  type ActionModifyInstanceConnectEndpointRequest,
} from "../models/action-modify-instance-connect-endpoint-request.js";
import type { Servers } from "../servers.js";

export class InstanceConnectEndpoint {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Instance Connect Endpoint
   *
   * @remarks
   * Creates an EC2 Instance Connect Endpoint. An EC2 Instance Connect Endpoint allows you to
   * connect to an instance, without requiring the instance to have a public IPv4 or public IPv6
   * address. For more information, see Connect to your instances using EC2 Instance Connect
   * Endpoint in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInstanceConnectEndpoint(
    request: InstanceConnectEndpoint.CreateInstanceConnectEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateInstanceConnectEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateInstanceConnectEndpointRequestSchema },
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
   * Delete Instance Connect Endpoint
   *
   * @remarks
   * Deletes the specified EC2 Instance Connect Endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstanceConnectEndpoint(
    request: InstanceConnectEndpoint.DeleteInstanceConnectEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteInstanceConnectEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteInstanceConnectEndpointRequestSchema },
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
   * Describe Instance Connect Endpoints
   *
   * @remarks
   * Describes the specified EC2 Instance Connect Endpoints or all EC2 Instance Connect Endpoints.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceConnectEndpoints(
    request: InstanceConnectEndpoint.DescribeInstanceConnectEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceConnectEndpoints"),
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
              schema: actionDescribeInstanceConnectEndpointsRequestSchema,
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
   * Modify Instance Connect Endpoint
   *
   * @remarks
   * Modifies the specified EC2 Instance Connect Endpoint. For more information, see Modify an EC2
   * Instance Connect Endpoint in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceConnectEndpoint(
    request: InstanceConnectEndpoint.ModifyInstanceConnectEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceConnectEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyInstanceConnectEndpointRequestSchema },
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

export namespace InstanceConnectEndpoint {
  export type CreateInstanceConnectEndpointRequestParams = {
    body2: ActionCreateInstanceConnectEndpointRequest;
  };

  export type DeleteInstanceConnectEndpointRequestParams = {
    body2: ActionDeleteInstanceConnectEndpointRequest;
  };

  export type DescribeInstanceConnectEndpointsRequestParams = {
    body2: ActionDescribeInstanceConnectEndpointsRequest;
  };

  export type ModifyInstanceConnectEndpointRequestParams = {
    body2: ActionModifyInstanceConnectEndpointRequest;
  };
}
