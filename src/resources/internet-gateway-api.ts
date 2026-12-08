import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachInternetGatewayRequestSchema,
  type ActionAttachInternetGatewayRequest,
} from "../models/action-attach-internet-gateway-request.js";
import {
  actionCreateInternetGatewayRequestSchema,
  type ActionCreateInternetGatewayRequest,
} from "../models/action-create-internet-gateway-request.js";
import {
  actionDeleteInternetGatewayRequestSchema,
  type ActionDeleteInternetGatewayRequest,
} from "../models/action-delete-internet-gateway-request.js";
import {
  actionDescribeInternetGatewaysRequestSchema,
  type ActionDescribeInternetGatewaysRequest,
} from "../models/action-describe-internet-gateways-request.js";
import {
  actionDetachInternetGatewayRequestSchema,
  type ActionDetachInternetGatewayRequest,
} from "../models/action-detach-internet-gateway-request.js";
import type { Servers } from "../servers.js";

export class InternetGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Internet Gateway
   *
   * @remarks
   * Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity
   * between the internet and the VPC. For more information, see Internet gateways in the Amazon VPC
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachInternetGateway(
    request: InternetGatewayApi.AttachInternetGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachInternetGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachInternetGatewayRequestSchema }],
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
   * Create Internet Gateway
   *
   * @remarks
   * Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach
   * it to a VPC using AttachInternetGateway. For more information, see Internet gateways in the
   * Amazon VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInternetGateway(
    request: InternetGatewayApi.CreateInternetGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateInternetGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateInternetGatewayRequestSchema }],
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
   * Delete Internet Gateway
   *
   * @remarks
   * Deletes the specified internet gateway. You must detach the internet gateway from the VPC
   * before you can delete it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInternetGateway(
    request: InternetGatewayApi.DeleteInternetGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteInternetGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteInternetGatewayRequestSchema }],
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
   * Describe Internet Gateways
   *
   * @remarks
   * Describes your internet gateways. The default is to describe all your internet gateways.
   * Alternatively, you can specify specific internet gateway IDs or filter the results to include
   * only the internet gateways that match specific criteria.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInternetGateways(
    request: InternetGatewayApi.DescribeInternetGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInternetGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInternetGatewaysRequestSchema },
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
   * Detach Internet Gateway
   *
   * @remarks
   * Detaches an internet gateway from a VPC, disabling connectivity between the internet and the
   * VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4
   * addresses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachInternetGateway(
    request: InternetGatewayApi.DetachInternetGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachInternetGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachInternetGatewayRequestSchema }],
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

export namespace InternetGatewayApi {
  export type AttachInternetGatewayRequestParams = {
    body2: ActionAttachInternetGatewayRequest;
  };

  export type CreateInternetGatewayRequestParams = {
    body2: ActionCreateInternetGatewayRequest;
  };

  export type DeleteInternetGatewayRequestParams = {
    body2: ActionDeleteInternetGatewayRequest;
  };

  export type DescribeInternetGatewaysRequestParams = {
    body2: ActionDescribeInternetGatewaysRequest;
  };

  export type DetachInternetGatewayRequestParams = {
    body2: ActionDetachInternetGatewayRequest;
  };
}
