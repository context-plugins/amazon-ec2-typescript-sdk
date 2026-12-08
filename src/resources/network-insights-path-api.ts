import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateNetworkInsightsPathRequestSchema,
  type ActionCreateNetworkInsightsPathRequest,
} from "../models/action-create-network-insights-path-request.js";
import {
  actionDeleteNetworkInsightsPathRequestSchema,
  type ActionDeleteNetworkInsightsPathRequest,
} from "../models/action-delete-network-insights-path-request.js";
import {
  actionDescribeNetworkInsightsPathsRequestSchema,
  type ActionDescribeNetworkInsightsPathsRequest,
} from "../models/action-describe-network-insights-paths-request.js";
import type { Servers } from "../servers.js";

export class NetworkInsightsPathApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Network Insights Path
   *
   * @remarks
   * Creates a path to analyze for reachability. Reachability Analyzer enables you to analyze and
   * debug network reachability between two resources in your virtual private cloud (VPC). For more
   * information, see the Reachability Analyzer Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNetworkInsightsPath(
    request: NetworkInsightsPathApi.CreateNetworkInsightsPathRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateNetworkInsightsPath"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateNetworkInsightsPathRequestSchema },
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
   * Delete Network Insights Path
   *
   * @remarks
   * Deletes the specified path.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNetworkInsightsPath(
    request: NetworkInsightsPathApi.DeleteNetworkInsightsPathRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNetworkInsightsPath"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteNetworkInsightsPathRequestSchema },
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
   * Describe Network Insights Paths
   *
   * @remarks
   * Describes one or more of your paths.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInsightsPaths(
    request: NetworkInsightsPathApi.DescribeNetworkInsightsPathsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInsightsPaths"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeNetworkInsightsPathsRequestSchema },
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

export namespace NetworkInsightsPathApi {
  export type CreateNetworkInsightsPathRequestParams = {
    body2: ActionCreateNetworkInsightsPathRequest;
  };

  export type DeleteNetworkInsightsPathRequestParams = {
    body2: ActionDeleteNetworkInsightsPathRequest;
  };

  export type DescribeNetworkInsightsPathsRequestParams = {
    body2: ActionDescribeNetworkInsightsPathsRequest;
  };
}
