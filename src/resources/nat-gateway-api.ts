import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateNatGatewayRequestSchema,
  type ActionCreateNatGatewayRequest,
} from "../models/action-create-nat-gateway-request.js";
import {
  actionDeleteNatGatewayRequestSchema,
  type ActionDeleteNatGatewayRequest,
} from "../models/action-delete-nat-gateway-request.js";
import {
  actionDescribeNatGatewaysRequestSchema,
  type ActionDescribeNatGatewaysRequest,
} from "../models/action-describe-nat-gateways-request.js";
import type { Servers } from "../servers.js";

export class NatGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Nat Gateway
   *
   * @remarks
   * Creates a NAT gateway in the specified subnet. This action creates a network interface in the
   * specified subnet with a private IP address from the IP address range of the subnet. You can
   * create either a public NAT gateway or a private NAT gateway. With a public NAT gateway,
   * internet-bound traffic from a private subnet can be routed to the NAT gateway, so that
   * instances in a private subnet can connect to the internet. With a private NAT gateway, private
   * communication is routed across VPCs and on-premises networks through a transit gateway or
   * virtual private gateway. Common use cases include running large workloads behind a small pool
   * of allowlisted IPv4 addresses, preserving private IPv4 addresses, and communicating between
   * overlapping networks. For more information, see NAT gateways in the Amazon VPC User Guide. When
   * you create a public NAT gateway and assign it an EIP or secondary EIPs, the network border
   * group of the EIPs must match the network border group of the Availability Zone (AZ) that the
   * public NAT gateway is in. If it's not the same, the NAT gateway will fail to launch. You can
   * see the network border group for the subnet's AZ by viewing the details of the subnet. Similarl
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNatGateway(
    request: NatGatewayApi.CreateNatGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNatGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateNatGatewayRequestSchema }],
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
   * Delete Nat Gateway
   *
   * @remarks
   * Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP
   * address, but does not release the address from your account. Deleting a NAT gateway does not
   * delete any NAT gateway routes in your route tables.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNatGateway(
    request: NatGatewayApi.DeleteNatGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNatGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteNatGatewayRequestSchema }],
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
   * Describe Nat Gateways
   *
   * @remarks
   * Describes your NAT gateways. The default is to describe all your NAT gateways. Alternatively,
   * you can specify specific NAT gateway IDs or filter the results to include only the NAT gateways
   * that match specific criteria.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNatGateways(
    request: NatGatewayApi.DescribeNatGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNatGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeNatGatewaysRequestSchema }],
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

export namespace NatGatewayApi {
  export type CreateNatGatewayRequestParams = {
    body2: ActionCreateNatGatewayRequest;
  };

  export type DeleteNatGatewayRequestParams = {
    body2: ActionDeleteNatGatewayRequest;
  };

  export type DescribeNatGatewaysRequestParams = {
    body2: ActionDescribeNatGatewaysRequest;
  };
}
