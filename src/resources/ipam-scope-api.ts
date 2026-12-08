import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateIpamScopeRequestSchema,
  type ActionCreateIpamScopeRequest,
} from "../models/action-create-ipam-scope-request.js";
import {
  actionDeleteIpamScopeRequestSchema,
  type ActionDeleteIpamScopeRequest,
} from "../models/action-delete-ipam-scope-request.js";
import {
  actionDescribeIpamScopesRequestSchema,
  type ActionDescribeIpamScopesRequest,
} from "../models/action-describe-ipam-scopes-request.js";
import {
  actionModifyIpamScopeRequestSchema,
  type ActionModifyIpamScopeRequest,
} from "../models/action-modify-ipam-scope-request.js";
import type { Servers } from "../servers.js";

export class IpamScopeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Ipam Scope
   *
   * @remarks
   * Create an IPAM scope. In IPAM, a scope is the highest-level container within IPAM. An IPAM
   * contains two default scopes. Each scope represents the IP space for a single network. The
   * private scope is intended for all private IP address space. The public scope is intended for
   * all public IP address space. Scopes enable you to reuse IP addresses across multiple
   * unconnected networks without causing IP address overlap or conflict. For more information, see
   * Add a scope in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIpamScope(
    request: IpamScopeApi.CreateIpamScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateIpamScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateIpamScopeRequestSchema }],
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
   * Delete Ipam Scope
   *
   * @remarks
   * Delete the scope for an IPAM. You cannot delete the default scopes. For more information, see
   * Delete a scope in the Amazon VPC IPAM User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIpamScope(
    request: IpamScopeApi.DeleteIpamScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteIpamScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteIpamScopeRequestSchema }],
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
   * Describe Ipam Scopes
   *
   * @remarks
   * Get information about your IPAM scopes.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIpamScopes(
    request: IpamScopeApi.DescribeIpamScopesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeIpamScopes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeIpamScopesRequestSchema }],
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
   * Modify Ipam Scope
   *
   * @remarks
   * Modify an IPAM scope.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyIpamScope(
    request: IpamScopeApi.ModifyIpamScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpamScope"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyIpamScopeRequestSchema }],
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

export namespace IpamScopeApi {
  export type CreateIpamScopeRequestParams = {
    body2: ActionCreateIpamScopeRequest;
  };

  export type DeleteIpamScopeRequestParams = {
    body2: ActionDeleteIpamScopeRequest;
  };

  export type DescribeIpamScopesRequestParams = {
    body2: ActionDescribeIpamScopesRequest;
  };

  export type ModifyIpamScopeRequestParams = {
    body2: ActionModifyIpamScopeRequest;
  };
}
