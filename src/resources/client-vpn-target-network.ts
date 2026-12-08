import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateClientVpnTargetNetworkRequestSchema,
  type ActionAssociateClientVpnTargetNetworkRequest,
} from "../models/action-associate-client-vpn-target-network-request.js";
import {
  actionDescribeClientVpnTargetNetworksRequestSchema,
  type ActionDescribeClientVpnTargetNetworksRequest,
} from "../models/action-describe-client-vpn-target-networks-request.js";
import {
  actionDisassociateClientVpnTargetNetworkRequestSchema,
  type ActionDisassociateClientVpnTargetNetworkRequest,
} from "../models/action-disassociate-client-vpn-target-network-request.js";
import type { Servers } from "../servers.js";

export class ClientVpnTargetNetwork {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Client Vpn Target Network
   *
   * @remarks
   * Associates a target network with a Client VPN endpoint. A target network is a subnet in a VPC.
   * You can associate multiple subnets from the same VPC with a Client VPN endpoint. You can
   * associate only one subnet in each Availability Zone. We recommend that you associate at least
   * two subnets to provide Availability Zone redundancy. If you specified a VPC when you created
   * the Client VPN endpoint or if you have previous subnet associations, the specified subnet must
   * be in the same VPC. To specify a subnet that's in a different VPC, you must first modify the
   * Client VPN endpoint (ModifyClientVpnEndpoint) and change the VPC that's associated with it.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateClientVpnTargetNetwork(
    request: ClientVpnTargetNetwork.AssociateClientVpnTargetNetworkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateClientVpnTargetNetwork"),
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
              schema: actionAssociateClientVpnTargetNetworkRequestSchema,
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
   * Describe Client Vpn Target Networks
   *
   * @remarks
   * Describes the target networks associated with the specified Client VPN endpoint.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeClientVpnTargetNetworks(
    request: ClientVpnTargetNetwork.DescribeClientVpnTargetNetworksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeClientVpnTargetNetworks"),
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
              schema: actionDescribeClientVpnTargetNetworksRequestSchema,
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
   * Disassociate Client Vpn Target Network
   *
   * @remarks
   * Disassociates a target network from the specified Client VPN endpoint. When you disassociate
   * the last target network from a Client VPN, the following happens: The route that was
   * automatically added for the VPC is deleted All active client connections are terminated New
   * client connections are disallowed The Client VPN endpoint's status changes to pending-associate
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateClientVpnTargetNetwork(
    request: ClientVpnTargetNetwork.DisassociateClientVpnTargetNetworkRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateClientVpnTargetNetwork"),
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
              schema: actionDisassociateClientVpnTargetNetworkRequestSchema,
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

export namespace ClientVpnTargetNetwork {
  export type AssociateClientVpnTargetNetworkRequestParams = {
    body2: ActionAssociateClientVpnTargetNetworkRequest;
  };

  export type DescribeClientVpnTargetNetworksRequestParams = {
    body2: ActionDescribeClientVpnTargetNetworksRequest;
  };

  export type DisassociateClientVpnTargetNetworkRequestParams = {
    body2: ActionDisassociateClientVpnTargetNetworkRequest;
  };
}
