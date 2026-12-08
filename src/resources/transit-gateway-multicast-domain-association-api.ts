import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAcceptTransitGatewayMulticastDomainAssociationsRequestSchema,
  type ActionAcceptTransitGatewayMulticastDomainAssociationsRequest,
} from "../models/action-accept-transit-gateway-multicast-domain-associations-request.js";
import {
  actionGetTransitGatewayMulticastDomainAssociationsRequestSchema,
  type ActionGetTransitGatewayMulticastDomainAssociationsRequest,
} from "../models/action-get-transit-gateway-multicast-domain-associations-request.js";
import {
  actionRejectTransitGatewayMulticastDomainAssociationsRequestSchema,
  type ActionRejectTransitGatewayMulticastDomainAssociationsRequest,
} from "../models/action-reject-transit-gateway-multicast-domain-associations-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayMulticastDomainAssociationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Transit Gateway Multicast Domain Associations
   *
   * @remarks
   * Accepts a request to associate subnets with a transit gateway multicast domain.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  acceptTransitGatewayMulticastDomainAssociations(
    request: TransitGatewayMulticastDomainAssociationApi.AcceptTransitGatewayMulticastDomainAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AcceptTransitGatewayMulticastDomainAssociations"),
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
              schema: actionAcceptTransitGatewayMulticastDomainAssociationsRequestSchema,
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
   * Get Transit Gateway Multicast Domain Associations
   *
   * @remarks
   * Gets information about the associations for the transit gateway multicast domain.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransitGatewayMulticastDomainAssociations(
    request: TransitGatewayMulticastDomainAssociationApi.GetTransitGatewayMulticastDomainAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTransitGatewayMulticastDomainAssociations"),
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
              schema: actionGetTransitGatewayMulticastDomainAssociationsRequestSchema,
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
   * Reject Transit Gateway Multicast Domain Associations
   *
   * @remarks
   * Rejects a request to associate cross-account subnets with a transit gateway multicast domain.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rejectTransitGatewayMulticastDomainAssociations(
    request: TransitGatewayMulticastDomainAssociationApi.RejectTransitGatewayMulticastDomainAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RejectTransitGatewayMulticastDomainAssociations"),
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
              schema: actionRejectTransitGatewayMulticastDomainAssociationsRequestSchema,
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

export namespace TransitGatewayMulticastDomainAssociationApi {
  export type AcceptTransitGatewayMulticastDomainAssociationsRequestParams = {
    body2: ActionAcceptTransitGatewayMulticastDomainAssociationsRequest;
  };

  export type GetTransitGatewayMulticastDomainAssociationsRequestParams = {
    body2: ActionGetTransitGatewayMulticastDomainAssociationsRequest;
  };

  export type RejectTransitGatewayMulticastDomainAssociationsRequestParams = {
    body2: ActionRejectTransitGatewayMulticastDomainAssociationsRequest;
  };
}
