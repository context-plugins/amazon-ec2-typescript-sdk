import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateEgressOnlyInternetGatewayRequestSchema,
  type ActionCreateEgressOnlyInternetGatewayRequest,
} from "../models/action-create-egress-only-internet-gateway-request.js";
import {
  actionDeleteEgressOnlyInternetGatewayRequestSchema,
  type ActionDeleteEgressOnlyInternetGatewayRequest,
} from "../models/action-delete-egress-only-internet-gateway-request.js";
import {
  actionDescribeEgressOnlyInternetGatewaysRequestSchema,
  type ActionDescribeEgressOnlyInternetGatewaysRequest,
} from "../models/action-describe-egress-only-internet-gateways-request.js";
import type { Servers } from "../servers.js";

export class EgressOnlyInternetGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Egress Only Internet Gateway
   *
   * @remarks
   * [IPv6 only] Creates an egress-only internet gateway for your VPC. An egress-only internet
   * gateway is used to enable outbound communication over IPv6 from instances in your VPC to the
   * internet, and prevents hosts outside of your VPC from initiating an IPv6 connection with your
   * instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEgressOnlyInternetGateway(
    request: EgressOnlyInternetGatewayApi.CreateEgressOnlyInternetGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateEgressOnlyInternetGateway"),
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
              schema: actionCreateEgressOnlyInternetGatewayRequestSchema,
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
   * Delete Egress Only Internet Gateway
   *
   * @remarks
   * Deletes an egress-only internet gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEgressOnlyInternetGateway(
    request: EgressOnlyInternetGatewayApi.DeleteEgressOnlyInternetGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteEgressOnlyInternetGateway"),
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
              schema: actionDeleteEgressOnlyInternetGatewayRequestSchema,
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
   * Describe Egress Only Internet Gateways
   *
   * @remarks
   * Describes your egress-only internet gateways. The default is to describe all your egress-only
   * internet gateways. Alternatively, you can specify specific egress-only internet gateway IDs or
   * filter the results to include only the egress-only internet gateways that match specific
   * criteria.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEgressOnlyInternetGateways(
    request: EgressOnlyInternetGatewayApi.DescribeEgressOnlyInternetGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEgressOnlyInternetGateways"),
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
              schema: actionDescribeEgressOnlyInternetGatewaysRequestSchema,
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

export namespace EgressOnlyInternetGatewayApi {
  export type CreateEgressOnlyInternetGatewayRequestParams = {
    body2: ActionCreateEgressOnlyInternetGatewayRequest;
  };

  export type DeleteEgressOnlyInternetGatewayRequestParams = {
    body2: ActionDeleteEgressOnlyInternetGatewayRequest;
  };

  export type DescribeEgressOnlyInternetGatewaysRequestParams = {
    body2: ActionDescribeEgressOnlyInternetGatewaysRequest;
  };
}
