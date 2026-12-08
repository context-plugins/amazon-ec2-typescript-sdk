import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTransitGatewayRequestSchema,
  type ActionCreateTransitGatewayRequest,
} from "../models/action-create-transit-gateway-request.js";
import {
  actionDeleteTransitGatewayRequestSchema,
  type ActionDeleteTransitGatewayRequest,
} from "../models/action-delete-transit-gateway-request.js";
import {
  actionDescribeTransitGatewaysRequestSchema,
  type ActionDescribeTransitGatewaysRequest,
} from "../models/action-describe-transit-gateways-request.js";
import {
  actionModifyTransitGatewayRequestSchema,
  type ActionModifyTransitGatewayRequest,
} from "../models/action-modify-transit-gateway-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Transit Gateway
   *
   * @remarks
   * Creates a transit gateway. You can use a transit gateway to interconnect your virtual private
   * clouds (VPC) and on-premises networks. After the transit gateway enters the available state,
   * you can attach your VPCs and VPN connections to the transit gateway. To attach your VPCs, use
   * CreateTransitGatewayVpcAttachment. To attach a VPN connection, use CreateCustomerGateway to
   * create a customer gateway and specify the ID of the customer gateway and the ID of the transit
   * gateway in a call to CreateVpnConnection. When you create a transit gateway, we create a
   * default transit gateway route table and use it as the default association route table and the
   * default propagation route table. You can use CreateTransitGatewayRouteTable to create
   * additional transit gateway route tables. If you disable automatic route propagation, we do not
   * create a default transit gateway route table. You can use
   * EnableTransitGatewayRouteTablePropagation to propagate routes from a resource attachment to a
   * transit gateway route table. If you disable automatic associations, you can use
   * AssociateTransitGatewayRouteTable to associate a resource attachment with a transit gateway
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
  createTransitGateway(
    request: TransitGatewayApi.CreateTransitGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateTransitGatewayRequestSchema }],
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
   * Delete Transit Gateway
   *
   * @remarks
   * Deletes the specified transit gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGateway(
    request: TransitGatewayApi.DeleteTransitGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteTransitGatewayRequestSchema }],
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
   * Describe Transit Gateways
   *
   * @remarks
   * Describes one or more transit gateways. By default, all transit gateways are described.
   * Alternatively, you can filter the results.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGateways(
    request: TransitGatewayApi.DescribeTransitGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTransitGatewaysRequestSchema }],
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
   * Modify Transit Gateway
   *
   * @remarks
   * Modifies the specified transit gateway. When you modify a transit gateway, the modified options
   * are applied to new transit gateway attachments only. Your existing transit gateway attachments
   * are not modified.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTransitGateway(
    request: TransitGatewayApi.ModifyTransitGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTransitGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyTransitGatewayRequestSchema }],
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

export namespace TransitGatewayApi {
  export type CreateTransitGatewayRequestParams = {
    body2: ActionCreateTransitGatewayRequest;
  };

  export type DeleteTransitGatewayRequestParams = {
    body2: ActionDeleteTransitGatewayRequest;
  };

  export type DescribeTransitGatewaysRequestParams = {
    body2: ActionDescribeTransitGatewaysRequest;
  };

  export type ModifyTransitGatewayRequestParams = {
    body2: ActionModifyTransitGatewayRequest;
  };
}
