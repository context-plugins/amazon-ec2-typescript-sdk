import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLocalGatewayVirtualInterfaceGroupRequestSchema,
  type ActionCreateLocalGatewayVirtualInterfaceGroupRequest,
} from "../models/action-create-local-gateway-virtual-interface-group-request.js";
import {
  actionDeleteLocalGatewayVirtualInterfaceGroupRequestSchema,
  type ActionDeleteLocalGatewayVirtualInterfaceGroupRequest,
} from "../models/action-delete-local-gateway-virtual-interface-group-request.js";
import {
  actionDescribeLocalGatewayVirtualInterfaceGroupsRequestSchema,
  type ActionDescribeLocalGatewayVirtualInterfaceGroupsRequest,
} from "../models/action-describe-local-gateway-virtual-interface-groups-request.js";
import type { Servers } from "../servers.js";

export class LocalGatewayVirtualInterfaceGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Local Gateway Virtual Interface Group
   *
   * @remarks
   * Create a local gateway virtual interface group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLocalGatewayVirtualInterfaceGroup(
    request: LocalGatewayVirtualInterfaceGroupApi.CreateLocalGatewayVirtualInterfaceGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLocalGatewayVirtualInterfaceGroup"),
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
              schema: actionCreateLocalGatewayVirtualInterfaceGroupRequestSchema,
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
   * Delete Local Gateway Virtual Interface Group
   *
   * @remarks
   * Delete the specified local gateway interface group.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLocalGatewayVirtualInterfaceGroup(
    request: LocalGatewayVirtualInterfaceGroupApi.DeleteLocalGatewayVirtualInterfaceGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLocalGatewayVirtualInterfaceGroup"),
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
              schema: actionDeleteLocalGatewayVirtualInterfaceGroupRequestSchema,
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
   * Describe Local Gateway Virtual Interface Groups
   *
   * @remarks
   * Describes the specified local gateway virtual interface groups.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLocalGatewayVirtualInterfaceGroups(
    request: LocalGatewayVirtualInterfaceGroupApi.DescribeLocalGatewayVirtualInterfaceGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLocalGatewayVirtualInterfaceGroups"),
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
              schema: actionDescribeLocalGatewayVirtualInterfaceGroupsRequestSchema,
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

export namespace LocalGatewayVirtualInterfaceGroupApi {
  export type CreateLocalGatewayVirtualInterfaceGroupRequestParams = {
    body2: ActionCreateLocalGatewayVirtualInterfaceGroupRequest;
  };

  export type DeleteLocalGatewayVirtualInterfaceGroupRequestParams = {
    body2: ActionDeleteLocalGatewayVirtualInterfaceGroupRequest;
  };

  export type DescribeLocalGatewayVirtualInterfaceGroupsRequestParams = {
    body2: ActionDescribeLocalGatewayVirtualInterfaceGroupsRequest;
  };
}
