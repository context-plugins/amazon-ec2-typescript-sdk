import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVerifiedAccessEndpointRequestSchema,
  type ActionCreateVerifiedAccessEndpointRequest,
} from "../models/action-create-verified-access-endpoint-request.js";
import {
  actionDeleteVerifiedAccessEndpointRequestSchema,
  type ActionDeleteVerifiedAccessEndpointRequest,
} from "../models/action-delete-verified-access-endpoint-request.js";
import {
  actionDescribeVerifiedAccessEndpointsRequestSchema,
  type ActionDescribeVerifiedAccessEndpointsRequest,
} from "../models/action-describe-verified-access-endpoints-request.js";
import {
  actionModifyVerifiedAccessEndpointRequestSchema,
  type ActionModifyVerifiedAccessEndpointRequest,
} from "../models/action-modify-verified-access-endpoint-request.js";
import type { Servers } from "../servers.js";

export class VerifiedAccessEndpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Verified Access Endpoint
   *
   * @remarks
   * An Amazon Web Services Verified Access endpoint is where you define your application along with
   * an optional endpoint-level access policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVerifiedAccessEndpoint(
    request: VerifiedAccessEndpointApi.CreateVerifiedAccessEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVerifiedAccessEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateVerifiedAccessEndpointRequestSchema },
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
   * Delete Verified Access Endpoint
   *
   * @remarks
   * Delete an Amazon Web Services Verified Access endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVerifiedAccessEndpoint(
    request: VerifiedAccessEndpointApi.DeleteVerifiedAccessEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVerifiedAccessEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteVerifiedAccessEndpointRequestSchema },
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
   * Describe Verified Access Endpoints
   *
   * @remarks
   * Describes the specified Amazon Web Services Verified Access endpoints.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVerifiedAccessEndpoints(
    request: VerifiedAccessEndpointApi.DescribeVerifiedAccessEndpointsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVerifiedAccessEndpoints"),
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
              schema: actionDescribeVerifiedAccessEndpointsRequestSchema,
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
   * Modify Verified Access Endpoint
   *
   * @remarks
   * Modifies the configuration of the specified Amazon Web Services Verified Access endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVerifiedAccessEndpoint(
    request: VerifiedAccessEndpointApi.ModifyVerifiedAccessEndpointRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVerifiedAccessEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyVerifiedAccessEndpointRequestSchema },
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

export namespace VerifiedAccessEndpointApi {
  export type CreateVerifiedAccessEndpointRequestParams = {
    body2: ActionCreateVerifiedAccessEndpointRequest;
  };

  export type DeleteVerifiedAccessEndpointRequestParams = {
    body2: ActionDeleteVerifiedAccessEndpointRequest;
  };

  export type DescribeVerifiedAccessEndpointsRequestParams = {
    body2: ActionDescribeVerifiedAccessEndpointsRequest;
  };

  export type ModifyVerifiedAccessEndpointRequestParams = {
    body2: ActionModifyVerifiedAccessEndpointRequest;
  };
}
