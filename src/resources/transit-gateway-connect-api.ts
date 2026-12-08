import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayConnectRequestSchema,
  type ActionCreateTransitGatewayConnectRequest,
} from "../models/action-create-transit-gateway-connect-request.js";
import {
  actionDeleteTransitGatewayConnectRequestSchema,
  type ActionDeleteTransitGatewayConnectRequest,
} from "../models/action-delete-transit-gateway-connect-request.js";
import {
  actionDescribeTransitGatewayConnectsRequestSchema,
  type ActionDescribeTransitGatewayConnectsRequest,
} from "../models/action-describe-transit-gateway-connects-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayConnectApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway Connect
   *
   * @remarks
   * Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment
   * is a GRE-based tunnel attachment that you can use to establish a connection between a transit
   * gateway and an appliance. A Connect attachment uses an existing VPC or Amazon Web Services
   * Direct Connect attachment as the underlying transport mechanism.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayConnect(
    request: TransitGatewayConnectApi.CreateTransitGatewayConnectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayConnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTransitGatewayConnectRequestSchema },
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
   * Delete Transit Gateway Connect
   *
   * @remarks
   * Deletes the specified Connect attachment. You must first delete any Connect peers for the
   * attachment.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayConnect(
    request: TransitGatewayConnectApi.DeleteTransitGatewayConnectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayConnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTransitGatewayConnectRequestSchema },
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
   * Describe Transit Gateway Connects
   *
   * @remarks
   * Describes one or more Connect attachments.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayConnects(
    request: TransitGatewayConnectApi.DescribeTransitGatewayConnectsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayConnects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTransitGatewayConnectsRequestSchema },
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

export namespace TransitGatewayConnectApi {
  export type CreateTransitGatewayConnectRequestParams = {
    body2: ActionCreateTransitGatewayConnectRequest;
  };

  export type DeleteTransitGatewayConnectRequestParams = {
    body2: ActionDeleteTransitGatewayConnectRequest;
  };

  export type DescribeTransitGatewayConnectsRequestParams = {
    body2: ActionDescribeTransitGatewayConnectsRequest;
  };
}
