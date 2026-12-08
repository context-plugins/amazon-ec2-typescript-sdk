import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateCarrierGatewayRequestSchema,
  type ActionCreateCarrierGatewayRequest,
} from "../models/action-create-carrier-gateway-request.js";
import {
  actionDeleteCarrierGatewayRequestSchema,
  type ActionDeleteCarrierGatewayRequest,
} from "../models/action-delete-carrier-gateway-request.js";
import {
  actionDescribeCarrierGatewaysRequestSchema,
  type ActionDescribeCarrierGatewaysRequest,
} from "../models/action-describe-carrier-gateways-request.js";
import type { Servers } from "../servers.js";

export class CarrierGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Carrier Gateway
   *
   * @remarks
   * Creates a carrier gateway. For more information about carrier gateways, see Carrier gateways in
   * the Amazon Web Services Wavelength Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCarrierGateway(
    request: CarrierGatewayApi.CreateCarrierGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCarrierGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateCarrierGatewayRequestSchema }],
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
   * Delete Carrier Gateway
   *
   * @remarks
   * Deletes a carrier gateway. If you do not delete the route that contains the carrier gateway as
   * the Target, the route is a blackhole route. For information about how to delete a route, see
   * DeleteRoute.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCarrierGateway(
    request: CarrierGatewayApi.DeleteCarrierGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteCarrierGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteCarrierGatewayRequestSchema }],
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
   * Describe Carrier Gateways
   *
   * @remarks
   * Describes one or more of your carrier gateways.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCarrierGateways(
    request: CarrierGatewayApi.DescribeCarrierGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCarrierGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeCarrierGatewaysRequestSchema }],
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

export namespace CarrierGatewayApi {
  export type CreateCarrierGatewayRequestParams = {
    body2: ActionCreateCarrierGatewayRequest;
  };

  export type DeleteCarrierGatewayRequestParams = {
    body2: ActionDeleteCarrierGatewayRequest;
  };

  export type DescribeCarrierGatewaysRequestParams = {
    body2: ActionDescribeCarrierGatewaysRequest;
  };
}
