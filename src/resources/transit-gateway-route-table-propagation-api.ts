import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDisableTransitGatewayRouteTablePropagationRequestSchema,
  type ActionDisableTransitGatewayRouteTablePropagationRequest,
} from "../models/action-disable-transit-gateway-route-table-propagation-request.js";
import {
  actionEnableTransitGatewayRouteTablePropagationRequestSchema,
  type ActionEnableTransitGatewayRouteTablePropagationRequest,
} from "../models/action-enable-transit-gateway-route-table-propagation-request.js";
import {
  actionGetTransitGatewayRouteTablePropagationsRequestSchema,
  type ActionGetTransitGatewayRouteTablePropagationsRequest,
} from "../models/action-get-transit-gateway-route-table-propagations-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayRouteTablePropagationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Transit Gateway Route Table Propagation
   *
   * @remarks
   * Disables the specified resource attachment from propagating routes to the specified propagation
   * route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableTransitGatewayRouteTablePropagation(
    request: TransitGatewayRouteTablePropagationApi.DisableTransitGatewayRouteTablePropagationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableTransitGatewayRouteTablePropagation"),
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
              schema: actionDisableTransitGatewayRouteTablePropagationRequestSchema,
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
   * Enable Transit Gateway Route Table Propagation
   *
   * @remarks
   * Enables the specified attachment to propagate routes to the specified propagation route table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableTransitGatewayRouteTablePropagation(
    request: TransitGatewayRouteTablePropagationApi.EnableTransitGatewayRouteTablePropagationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableTransitGatewayRouteTablePropagation"),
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
              schema: actionEnableTransitGatewayRouteTablePropagationRequestSchema,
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
   * Get Transit Gateway Route Table Propagations
   *
   * @remarks
   * Gets information about the route table propagations for the specified transit gateway route
   * table.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayRouteTablePropagations(
    request: TransitGatewayRouteTablePropagationApi.GetTransitGatewayRouteTablePropagationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayRouteTablePropagations"),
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
              schema: actionGetTransitGatewayRouteTablePropagationsRequestSchema,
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

export namespace TransitGatewayRouteTablePropagationApi {
  export type DisableTransitGatewayRouteTablePropagationRequestParams = {
    body2: ActionDisableTransitGatewayRouteTablePropagationRequest;
  };

  export type EnableTransitGatewayRouteTablePropagationRequestParams = {
    body2: ActionEnableTransitGatewayRouteTablePropagationRequest;
  };

  export type GetTransitGatewayRouteTablePropagationsRequestParams = {
    body2: ActionGetTransitGatewayRouteTablePropagationsRequest;
  };
}
