import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachVpnGatewayRequestSchema,
  type ActionAttachVpnGatewayRequest,
} from "../models/action-attach-vpn-gateway-request.js";
import {
  actionCreateVpnGatewayRequestSchema,
  type ActionCreateVpnGatewayRequest,
} from "../models/action-create-vpn-gateway-request.js";
import {
  actionDeleteVpnGatewayRequestSchema,
  type ActionDeleteVpnGatewayRequest,
} from "../models/action-delete-vpn-gateway-request.js";
import {
  actionDescribeVpnGatewaysRequestSchema,
  type ActionDescribeVpnGatewaysRequest,
} from "../models/action-describe-vpn-gateways-request.js";
import {
  actionDetachVpnGatewayRequestSchema,
  type ActionDetachVpnGatewayRequest,
} from "../models/action-detach-vpn-gateway-request.js";
import type { Servers } from "../servers.js";

export class VpnGatewayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Vpn Gateway
   *
   * @remarks
   * Attaches an available virtual private gateway to a VPC. You can attach one virtual private
   * gateway to one VPC at a time. For more information, see Amazon Web Services Site-to-Site VPN in
   * the Amazon Web Services Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  attachVpnGateway(
    request: VpnGatewayApi.AttachVpnGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachVpnGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachVpnGatewayRequestSchema }],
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
   * Create Vpn Gateway
   *
   * @remarks
   * Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of
   * your VPN connection. You can create a virtual private gateway before creating the VPC itself.
   * For more information, see Amazon Web Services Site-to-Site VPN in the Amazon Web Services
   * Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpnGateway(
    request: VpnGatewayApi.CreateVpnGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpnGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVpnGatewayRequestSchema }],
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
   * Delete Vpn Gateway
   *
   * @remarks
   * Deletes the specified virtual private gateway. You must first detach the virtual private
   * gateway from the VPC. Note that you don't need to delete the virtual private gateway if you
   * plan to delete and recreate the VPN connection between your VPC and your network.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpnGateway(
    request: VpnGatewayApi.DeleteVpnGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpnGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVpnGatewayRequestSchema }],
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
   * Describe Vpn Gateways
   *
   * @remarks
   * Describes one or more of your virtual private gateways. For more information, see Amazon Web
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
  describeVpnGateways(
    request: VpnGatewayApi.DescribeVpnGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpnGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVpnGatewaysRequestSchema }],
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
   * Detach Vpn Gateway
   *
   * @remarks
   * Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the
   * VPC and not use it anymore. You can confirm a virtual private gateway has been completely
   * detached from a VPC by describing the virtual private gateway (any attachments to the virtual
   * private gateway are also described). You must wait for the attachment's state to switch to
   * detached before you can delete the VPC or attach a different VPC to the virtual private
   * gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detachVpnGateway(
    request: VpnGatewayApi.DetachVpnGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachVpnGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachVpnGatewayRequestSchema }],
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

export namespace VpnGatewayApi {
  export type AttachVpnGatewayRequestParams = {
    body2: ActionAttachVpnGatewayRequest;
  };

  export type CreateVpnGatewayRequestParams = {
    body2: ActionCreateVpnGatewayRequest;
  };

  export type DeleteVpnGatewayRequestParams = {
    body2: ActionDeleteVpnGatewayRequest;
  };

  export type DescribeVpnGatewaysRequestParams = {
    body2: ActionDescribeVpnGatewaysRequest;
  };

  export type DetachVpnGatewayRequestParams = {
    body2: ActionDetachVpnGatewayRequest;
  };
}
