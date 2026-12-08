import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayMeteringPolicyRequestSchema,
  type ActionCreateTransitGatewayMeteringPolicyRequest,
} from "../models/action-create-transit-gateway-metering-policy-request.js";
import {
  actionDeleteTransitGatewayMeteringPolicyRequestSchema,
  type ActionDeleteTransitGatewayMeteringPolicyRequest,
} from "../models/action-delete-transit-gateway-metering-policy-request.js";
import {
  actionDescribeTransitGatewayMeteringPoliciesRequestSchema,
  type ActionDescribeTransitGatewayMeteringPoliciesRequest,
} from "../models/action-describe-transit-gateway-metering-policies-request.js";
import {
  actionModifyTransitGatewayMeteringPolicyRequestSchema,
  type ActionModifyTransitGatewayMeteringPolicyRequest,
} from "../models/action-modify-transit-gateway-metering-policy-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayMeteringPolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Metering Policy
   *
   * @remarks
   * Creates a metering policy for a transit gateway to track and measure network traffic.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayMeteringPolicy(
    request: TransitGatewayMeteringPolicyApi.CreateTransitGatewayMeteringPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayMeteringPolicy"),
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
              schema: actionCreateTransitGatewayMeteringPolicyRequestSchema,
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
   * Delete Transit Gateway Metering Policy
   *
   * @remarks
   * Deletes a transit gateway metering policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayMeteringPolicy(
    request: TransitGatewayMeteringPolicyApi.DeleteTransitGatewayMeteringPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayMeteringPolicy"),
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
              schema: actionDeleteTransitGatewayMeteringPolicyRequestSchema,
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
   * Describe Transit Gateway Metering Policies
   *
   * @remarks
   * Describes one or more transit gateway metering policies.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayMeteringPolicies(
    request: TransitGatewayMeteringPolicyApi.DescribeTransitGatewayMeteringPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayMeteringPolicies"),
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
              schema: actionDescribeTransitGatewayMeteringPoliciesRequestSchema,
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
   * Modify Transit Gateway Metering Policy
   *
   * @remarks
   * Modifies a transit gateway metering policy.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTransitGatewayMeteringPolicy(
    request: TransitGatewayMeteringPolicyApi.ModifyTransitGatewayMeteringPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTransitGatewayMeteringPolicy"),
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
              schema: actionModifyTransitGatewayMeteringPolicyRequestSchema,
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

export namespace TransitGatewayMeteringPolicyApi {
  export type CreateTransitGatewayMeteringPolicyRequestParams = {
    body2: ActionCreateTransitGatewayMeteringPolicyRequest;
  };

  export type DeleteTransitGatewayMeteringPolicyRequestParams = {
    body2: ActionDeleteTransitGatewayMeteringPolicyRequest;
  };

  export type DescribeTransitGatewayMeteringPoliciesRequestParams = {
    body2: ActionDescribeTransitGatewayMeteringPoliciesRequest;
  };

  export type ModifyTransitGatewayMeteringPolicyRequestParams = {
    body2: ActionModifyTransitGatewayMeteringPolicyRequest;
  };
}
