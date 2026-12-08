import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateNetworkInsightsAccessScopeRequestSchema,
  type ActionCreateNetworkInsightsAccessScopeRequest,
} from "../models/action-create-network-insights-access-scope-request.js";
import {
  actionDeleteNetworkInsightsAccessScopeRequestSchema,
  type ActionDeleteNetworkInsightsAccessScopeRequest,
} from "../models/action-delete-network-insights-access-scope-request.js";
import {
  actionDescribeNetworkInsightsAccessScopesRequestSchema,
  type ActionDescribeNetworkInsightsAccessScopesRequest,
} from "../models/action-describe-network-insights-access-scopes-request.js";
import type { Servers } from "../servers.js";

export class NetworkInsightsAccessScopeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Network Insights Access Scope
   *
   * @remarks
   * Creates a Network Access Scope. Amazon Web Services Network Access Analyzer enables cloud
   * networking and cloud operations teams to verify that their networks on Amazon Web Services
   * conform to their network security and governance objectives. For more information, see the
   * Amazon Web Services Network Access Analyzer Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkInsightsAccessScope(
    request: NetworkInsightsAccessScopeApi.CreateNetworkInsightsAccessScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNetworkInsightsAccessScope"),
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
              schema: actionCreateNetworkInsightsAccessScopeRequestSchema,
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
   * Delete Network Insights Access Scope
   *
   * @remarks
   * Deletes the specified Network Access Scope.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkInsightsAccessScope(
    request: NetworkInsightsAccessScopeApi.DeleteNetworkInsightsAccessScopeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkInsightsAccessScope"),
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
              schema: actionDeleteNetworkInsightsAccessScopeRequestSchema,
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
   * Describe Network Insights Access Scopes
   *
   * @remarks
   * Describes the specified Network Access Scopes.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInsightsAccessScopes(
    request: NetworkInsightsAccessScopeApi.DescribeNetworkInsightsAccessScopesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInsightsAccessScopes"),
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
              schema: actionDescribeNetworkInsightsAccessScopesRequestSchema,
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

export namespace NetworkInsightsAccessScopeApi {
  export type CreateNetworkInsightsAccessScopeRequestParams = {
    body2: ActionCreateNetworkInsightsAccessScopeRequest;
  };

  export type DeleteNetworkInsightsAccessScopeRequestParams = {
    body2: ActionDeleteNetworkInsightsAccessScopeRequest;
  };

  export type DescribeNetworkInsightsAccessScopesRequestParams = {
    body2: ActionDescribeNetworkInsightsAccessScopesRequest;
  };
}
