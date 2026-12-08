import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateTransitGatewayMulticastDomainRequestSchema,
  type ActionAssociateTransitGatewayMulticastDomainRequest,
} from "../models/action-associate-transit-gateway-multicast-domain-request.js";
import {
  actionCreateTransitGatewayMulticastDomainRequestSchema,
  type ActionCreateTransitGatewayMulticastDomainRequest,
} from "../models/action-create-transit-gateway-multicast-domain-request.js";
import {
  actionDeleteTransitGatewayMulticastDomainRequestSchema,
  type ActionDeleteTransitGatewayMulticastDomainRequest,
} from "../models/action-delete-transit-gateway-multicast-domain-request.js";
import {
  actionDescribeTransitGatewayMulticastDomainsRequestSchema,
  type ActionDescribeTransitGatewayMulticastDomainsRequest,
} from "../models/action-describe-transit-gateway-multicast-domains-request.js";
import {
  actionDisassociateTransitGatewayMulticastDomainRequestSchema,
  type ActionDisassociateTransitGatewayMulticastDomainRequest,
} from "../models/action-disassociate-transit-gateway-multicast-domain-request.js";
import type { Servers } from "../servers.js";

export class TransitGatewayMulticastDomainApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Transit Gateway Multicast Domain
   *
   * @remarks
   * Associates the specified subnets and transit gateway attachments with the specified transit
   * gateway multicast domain. The transit gateway attachment must be in the available state before
   * you can add a resource. Use DescribeTransitGatewayAttachments to see the state of the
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
  associateTransitGatewayMulticastDomain(
    request: TransitGatewayMulticastDomainApi.AssociateTransitGatewayMulticastDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateTransitGatewayMulticastDomain"),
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
              schema: actionAssociateTransitGatewayMulticastDomainRequestSchema,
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
   * Create Transit Gateway Multicast Domain
   *
   * @remarks
   * Creates a multicast domain using the specified transit gateway. The transit gateway must be in
   * the available state before you create a domain. Use DescribeTransitGateways to see the state of
   * transit gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTransitGatewayMulticastDomain(
    request: TransitGatewayMulticastDomainApi.CreateTransitGatewayMulticastDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTransitGatewayMulticastDomain"),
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
              schema: actionCreateTransitGatewayMulticastDomainRequestSchema,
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
   * Delete Transit Gateway Multicast Domain
   *
   * @remarks
   * Deletes the specified transit gateway multicast domain.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTransitGatewayMulticastDomain(
    request: TransitGatewayMulticastDomainApi.DeleteTransitGatewayMulticastDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTransitGatewayMulticastDomain"),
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
              schema: actionDeleteTransitGatewayMulticastDomainRequestSchema,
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
   * Describe Transit Gateway Multicast Domains
   *
   * @remarks
   * Describes one or more transit gateway multicast domains.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTransitGatewayMulticastDomains(
    request: TransitGatewayMulticastDomainApi.DescribeTransitGatewayMulticastDomainsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTransitGatewayMulticastDomains"),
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
              schema: actionDescribeTransitGatewayMulticastDomainsRequestSchema,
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
   * Disassociate Transit Gateway Multicast Domain
   *
   * @remarks
   * Disassociates the specified subnets from the transit gateway multicast domain.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateTransitGatewayMulticastDomain(
    request: TransitGatewayMulticastDomainApi.DisassociateTransitGatewayMulticastDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateTransitGatewayMulticastDomain"),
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
              schema: actionDisassociateTransitGatewayMulticastDomainRequestSchema,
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

export namespace TransitGatewayMulticastDomainApi {
  export type AssociateTransitGatewayMulticastDomainRequestParams = {
    body2: ActionAssociateTransitGatewayMulticastDomainRequest;
  };

  export type CreateTransitGatewayMulticastDomainRequestParams = {
    body2: ActionCreateTransitGatewayMulticastDomainRequest;
  };

  export type DeleteTransitGatewayMulticastDomainRequestParams = {
    body2: ActionDeleteTransitGatewayMulticastDomainRequest;
  };

  export type DescribeTransitGatewayMulticastDomainsRequestParams = {
    body2: ActionDescribeTransitGatewayMulticastDomainsRequest;
  };

  export type DisassociateTransitGatewayMulticastDomainRequestParams = {
    body2: ActionDisassociateTransitGatewayMulticastDomainRequest;
  };
}
