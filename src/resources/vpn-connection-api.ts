import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpnConnectionRequestSchema,
  type ActionCreateVpnConnectionRequest,
} from "../models/action-create-vpn-connection-request.js";
import {
  actionDeleteVpnConnectionRequestSchema,
  type ActionDeleteVpnConnectionRequest,
} from "../models/action-delete-vpn-connection-request.js";
import {
  actionDescribeVpnConnectionsRequestSchema,
  type ActionDescribeVpnConnectionsRequest,
} from "../models/action-describe-vpn-connections-request.js";
import {
  actionModifyVpnConnectionRequestSchema,
  type ActionModifyVpnConnectionRequest,
} from "../models/action-modify-vpn-connection-request.js";
import type { Servers } from "../servers.js";

export class VpnConnectionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpn Connection
   *
   * @remarks
   * Creates a VPN connection between an existing virtual private gateway or transit gateway and a
   * customer gateway. The supported connection type is ipsec.1. The response includes information
   * that you need to give to your network administrator to configure your customer gateway. We
   * strongly recommend that you use HTTPS when calling this operation because the response contains
   * sensitive cryptographic information for configuring your customer gateway device. If you decide
   * to shut down your VPN connection for any reason and later create a new VPN connection, you must
   * reconfigure your customer gateway with the new information returned from this call. This is an
   * idempotent operation. If you perform the operation more than once, Amazon EC2 doesn't return an
   * error. For more information, see Amazon Web Services Site-to-Site VPN in the Amazon Web
   * Services Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpnConnection(
    request: VpnConnectionApi.CreateVpnConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpnConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateVpnConnectionRequestSchema }],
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
   * Delete Vpn Connection
   *
   * @remarks
   * Deletes the specified VPN connection. If you're deleting the VPC and its associated components,
   * we recommend that you detach the virtual private gateway from the VPC and delete the VPC before
   * deleting the VPN connection. If you believe that the tunnel credentials for your VPN connection
   * have been compromised, you can delete the VPN connection and create a new one that has new
   * keys, without needing to delete the VPC or virtual private gateway. If you create a new VPN
   * connection, you must reconfigure the customer gateway device using the new configuration
   * information returned with the new VPN connection ID. For certificate-based authentication,
   * delete all Certificate Manager (ACM) private certificates used for the Amazon Web Services-side
   * tunnel endpoints for the VPN connection before deleting the VPN connection.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpnConnection(
    request: VpnConnectionApi.DeleteVpnConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpnConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteVpnConnectionRequestSchema }],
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
   * Describe Vpn Connections
   *
   * @remarks
   * Describes one or more of your VPN connections. For more information, see Amazon Web Services
   * Site-to-Site VPN in the Amazon Web Services Site-to-Site VPN User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpnConnections(
    request: VpnConnectionApi.DescribeVpnConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpnConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeVpnConnectionsRequestSchema }],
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
   * Modify Vpn Connection
   *
   * @remarks
   * Modifies the customer gateway or the target gateway of an Amazon Web Services Site-to-Site VPN
   * connection. To modify the target gateway, the following migration options are available: An
   * existing virtual private gateway to a new virtual private gateway An existing virtual private
   * gateway to a transit gateway An existing transit gateway to a new transit gateway An existing
   * transit gateway to a virtual private gateway Before you perform the migration to the new
   * gateway, you must configure the new gateway. Use CreateVpnGateway to create a virtual private
   * gateway, or CreateTransitGateway to create a transit gateway. This step is required when you
   * migrate from a virtual private gateway with static routes to a transit gateway. You must delete
   * the static routes before you migrate to the new gateway. Keep a copy of the static route before
   * you delete it. You will need to add back these routes to the transit gateway after the VPN
   * connection migration is complete. After you migrate to the new gateway, you might need to
   * modify your VPC route table. Use CreateRoute and DeleteRoute to make the changes described in
   * Update VPC route tables in the Amazon Web Services Site-to-Site VPN User Guide. Wh
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpnConnection(
    request: VpnConnectionApi.ModifyVpnConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpnConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyVpnConnectionRequestSchema }],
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

export namespace VpnConnectionApi {
  export type CreateVpnConnectionRequestParams = {
    body2: ActionCreateVpnConnectionRequest;
  };

  export type DeleteVpnConnectionRequestParams = {
    body2: ActionDeleteVpnConnectionRequest;
  };

  export type DescribeVpnConnectionsRequestParams = {
    body2: ActionDescribeVpnConnectionsRequest;
  };

  export type ModifyVpnConnectionRequestParams = {
    body2: ActionModifyVpnConnectionRequest;
  };
}
