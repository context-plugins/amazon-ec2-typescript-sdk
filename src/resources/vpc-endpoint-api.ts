import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpcEndpointRequestSchema,
  type ActionCreateVpcEndpointRequest,
} from "../models/action-create-vpc-endpoint-request.js";
import {
  actionDeleteVpcEndpointsRequestSchema,
  type ActionDeleteVpcEndpointsRequest,
} from "../models/action-delete-vpc-endpoints-request.js";
import {
  actionDescribeVpcEndpointsRequestSchema,
  type ActionDescribeVpcEndpointsRequest,
} from "../models/action-describe-vpc-endpoints-request.js";
import {
  actionModifyVpcEndpointRequestSchema,
  type ActionModifyVpcEndpointRequest,
} from "../models/action-modify-vpc-endpoint-request.js";
import type { Servers } from "../servers.js";

export class VpcEndpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Endpoint
   *
   * @remarks
   * Creates a VPC endpoint. A VPC endpoint provides a private connection between the specified VPC
   * and the specified endpoint service. You can use an endpoint service provided by Amazon Web
   * Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account.
   * For more information, see the Amazon Web Services PrivateLink User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcEndpoint(
    request: VpcEndpointApi.CreateVpcEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpcEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVpcEndpointRequestSchema }],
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
   * Delete Vpc Endpoints
   *
   * @remarks
   * Deletes the specified VPC endpoints. When you delete a gateway endpoint, we delete the endpoint
   * routes in the route tables for the endpoint. When you delete a Gateway Load Balancer endpoint,
   * we delete its endpoint network interfaces. You can only delete Gateway Load Balancer endpoints
   * when the routes that are associated with the endpoint are deleted. When you delete an interface
   * endpoint, we delete its endpoint network interfaces.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcEndpoints(
    request: VpcEndpointApi.DeleteVpcEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpcEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVpcEndpointsRequestSchema }],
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
   * Describe Vpc Endpoints
   *
   * @remarks
   * Describes your VPC endpoints. The default is to describe all your VPC endpoints. Alternatively,
   * you can specify specific VPC endpoint IDs or filter the results to include only the VPC
   * endpoints that match specific criteria.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpoints(
    request: VpcEndpointApi.DescribeVpcEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVpcEndpointsRequestSchema }],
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
   * Modify Vpc Endpoint
   *
   * @remarks
   * Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on
   * the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information,
   * see the Amazon Web Services PrivateLink Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEndpoint(
    request: VpcEndpointApi.ModifyVpcEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVpcEndpointRequestSchema }],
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

export namespace VpcEndpointApi {
  export type CreateVpcEndpointRequestParams = {
    body2: ActionCreateVpcEndpointRequest;
  };

  export type DeleteVpcEndpointsRequestParams = {
    body2: ActionDeleteVpcEndpointsRequest;
  };

  export type DescribeVpcEndpointsRequestParams = {
    body2: ActionDescribeVpcEndpointsRequest;
  };

  export type ModifyVpcEndpointRequestParams = {
    body2: ActionModifyVpcEndpointRequest;
  };
}
