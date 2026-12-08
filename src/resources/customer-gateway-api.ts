import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateCustomerGatewayRequestSchema,
  type ActionCreateCustomerGatewayRequest,
} from "../models/action-create-customer-gateway-request.js";
import {
  actionDeleteCustomerGatewayRequestSchema,
  type ActionDeleteCustomerGatewayRequest,
} from "../models/action-delete-customer-gateway-request.js";
import {
  actionDescribeCustomerGatewaysRequestSchema,
  type ActionDescribeCustomerGatewaysRequest,
} from "../models/action-describe-customer-gateways-request.js";
import type { Servers } from "../servers.js";

export class CustomerGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Customer Gateway
   *
   * @remarks
   * Provides information to Amazon Web Services about your customer gateway device. The customer
   * gateway device is the appliance at your end of the VPN connection. You must provide the IP
   * address of the customer gateway device’s external interface. The IP address must be static and
   * can be behind a device performing network address translation (NAT). For devices that use
   * Border Gateway Protocol (BGP), you can also provide the device's BGP Autonomous System Number
   * (ASN). You can use an existing ASN assigned to your network. If you don't have an ASN already,
   * you can use a private ASN. For more information, see Customer gateway options for your
   * Site-to-Site VPN connection in the Amazon Web Services Site-to-Site VPN User Guide. To create
   * more than one customer gateway with the same VPN type, IP address, and BGP ASN, specify a
   * unique device name for each customer gateway. An identical request returns information about
   * the existing customer gateway; it doesn't create a new customer gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCustomerGateway(
    request: CustomerGatewayApi.CreateCustomerGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateCustomerGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateCustomerGatewayRequestSchema }],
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
   * Delete Customer Gateway
   *
   * @remarks
   * Deletes the specified customer gateway. You must delete the VPN connection before you can
   * delete the customer gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCustomerGateway(
    request: CustomerGatewayApi.DeleteCustomerGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteCustomerGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteCustomerGatewayRequestSchema }],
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
   * Describe Customer Gateways
   *
   * @remarks
   * Describes one or more of your VPN customer gateways. For more information, see Amazon Web
   * Services Site-to-Site VPN in the Amazon Web Services Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCustomerGateways(
    request: CustomerGatewayApi.DescribeCustomerGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCustomerGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeCustomerGatewaysRequestSchema },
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

export namespace CustomerGatewayApi {
  export type CreateCustomerGatewayRequestParams = {
    body2: ActionCreateCustomerGatewayRequest;
  };

  export type DeleteCustomerGatewayRequestParams = {
    body2: ActionDeleteCustomerGatewayRequest;
  };

  export type DescribeCustomerGatewaysRequestParams = {
    body2: ActionDescribeCustomerGatewaysRequest;
  };
}
