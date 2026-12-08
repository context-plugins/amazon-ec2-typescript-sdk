import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpcEndpointServiceConfigurationRequestSchema,
  type ActionCreateVpcEndpointServiceConfigurationRequest,
} from "../models/action-create-vpc-endpoint-service-configuration-request.js";
import {
  actionDeleteVpcEndpointServiceConfigurationsRequestSchema,
  type ActionDeleteVpcEndpointServiceConfigurationsRequest,
} from "../models/action-delete-vpc-endpoint-service-configurations-request.js";
import {
  actionDescribeVpcEndpointServiceConfigurationsRequestSchema,
  type ActionDescribeVpcEndpointServiceConfigurationsRequest,
} from "../models/action-describe-vpc-endpoint-service-configurations-request.js";
import {
  actionModifyVpcEndpointServiceConfigurationRequestSchema,
  type ActionModifyVpcEndpointServiceConfigurationRequest,
} from "../models/action-modify-vpc-endpoint-service-configuration-request.js";
import type { Servers } from "../servers.js";

export class VpcEndpointServiceConfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Endpoint Service Configuration
   *
   * @remarks
   * Creates a VPC endpoint service to which service consumers (Amazon Web Services accounts, users,
   * and IAM roles) can connect. Before you create an endpoint service, you must create one of the
   * following for your service: A Network Load Balancer. Service consumers connect to your service
   * using an interface endpoint. A Gateway Load Balancer. Service consumers connect to your service
   * using a Gateway Load Balancer endpoint. If you set the private DNS name, you must prove that
   * you own the private DNS domain name. For more information, see the Amazon Web Services
   * PrivateLink Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcEndpointServiceConfiguration(
    request: VpcEndpointServiceConfiguration.CreateVpcEndpointServiceConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpcEndpointServiceConfiguration"),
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
              schema: actionCreateVpcEndpointServiceConfigurationRequestSchema,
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
   * Delete Vpc Endpoint Service Configurations
   *
   * @remarks
   * Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint
   * service configuration, you must reject any Available or PendingAcceptance interface endpoint
   * connections that are attached to the service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcEndpointServiceConfigurations(
    request: VpcEndpointServiceConfiguration.DeleteVpcEndpointServiceConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpcEndpointServiceConfigurations"),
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
              schema: actionDeleteVpcEndpointServiceConfigurationsRequestSchema,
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
   * Describe Vpc Endpoint Service Configurations
   *
   * @remarks
   * Describes the VPC endpoint service configurations in your account (your services).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpointServiceConfigurations(
    request: VpcEndpointServiceConfiguration.DescribeVpcEndpointServiceConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpointServiceConfigurations"),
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
              schema: actionDescribeVpcEndpointServiceConfigurationsRequestSchema,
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
   * Modify Vpc Endpoint Service Configuration
   *
   * @remarks
   * Modifies the attributes of the specified VPC endpoint service configuration. If you set or
   * modify the private DNS name, you must prove that you own the private DNS domain name.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEndpointServiceConfiguration(
    request: VpcEndpointServiceConfiguration.ModifyVpcEndpointServiceConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEndpointServiceConfiguration"),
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
              schema: actionModifyVpcEndpointServiceConfigurationRequestSchema,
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

export namespace VpcEndpointServiceConfiguration {
  export type CreateVpcEndpointServiceConfigurationRequestParams = {
    body2: ActionCreateVpcEndpointServiceConfigurationRequest;
  };

  export type DeleteVpcEndpointServiceConfigurationsRequestParams = {
    body2: ActionDeleteVpcEndpointServiceConfigurationsRequest;
  };

  export type DescribeVpcEndpointServiceConfigurationsRequestParams = {
    body2: ActionDescribeVpcEndpointServiceConfigurationsRequest;
  };

  export type ModifyVpcEndpointServiceConfigurationRequestParams = {
    body2: ActionModifyVpcEndpointServiceConfigurationRequest;
  };
}
