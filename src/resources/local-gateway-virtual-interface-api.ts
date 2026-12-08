import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLocalGatewayVirtualInterfaceRequestSchema,
  type ActionCreateLocalGatewayVirtualInterfaceRequest,
} from "../models/action-create-local-gateway-virtual-interface-request.js";
import {
  actionDeleteLocalGatewayVirtualInterfaceRequestSchema,
  type ActionDeleteLocalGatewayVirtualInterfaceRequest,
} from "../models/action-delete-local-gateway-virtual-interface-request.js";
import {
  actionDescribeLocalGatewayVirtualInterfacesRequestSchema,
  type ActionDescribeLocalGatewayVirtualInterfacesRequest,
} from "../models/action-describe-local-gateway-virtual-interfaces-request.js";
import type { Servers } from "../servers.js";

export class LocalGatewayVirtualInterfaceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Local Gateway Virtual Interface
   *
   * @remarks
   * Create a virtual interface for a local gateway.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocalGatewayVirtualInterface(
    request: LocalGatewayVirtualInterfaceApi.CreateLocalGatewayVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLocalGatewayVirtualInterface"),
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
              schema: actionCreateLocalGatewayVirtualInterfaceRequestSchema,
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
   * Delete Local Gateway Virtual Interface
   *
   * @remarks
   * Deletes the specified local gateway virtual interface.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocalGatewayVirtualInterface(
    request: LocalGatewayVirtualInterfaceApi.DeleteLocalGatewayVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLocalGatewayVirtualInterface"),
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
              schema: actionDeleteLocalGatewayVirtualInterfaceRequestSchema,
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
   * Describe Local Gateway Virtual Interfaces
   *
   * @remarks
   * Describes the specified local gateway virtual interfaces.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLocalGatewayVirtualInterfaces(
    request: LocalGatewayVirtualInterfaceApi.DescribeLocalGatewayVirtualInterfacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLocalGatewayVirtualInterfaces"),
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
              schema: actionDescribeLocalGatewayVirtualInterfacesRequestSchema,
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

export namespace LocalGatewayVirtualInterfaceApi {
  export type CreateLocalGatewayVirtualInterfaceRequestParams = {
    body2: ActionCreateLocalGatewayVirtualInterfaceRequest;
  };

  export type DeleteLocalGatewayVirtualInterfaceRequestParams = {
    body2: ActionDeleteLocalGatewayVirtualInterfaceRequest;
  };

  export type DescribeLocalGatewayVirtualInterfacesRequestParams = {
    body2: ActionDescribeLocalGatewayVirtualInterfacesRequest;
  };
}
