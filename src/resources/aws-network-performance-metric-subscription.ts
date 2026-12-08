import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeAwsNetworkPerformanceMetricSubscriptionsRequestSchema,
  type ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRequest,
} from "../models/action-describe-aws-network-performance-metric-subscriptions-request.js";
import {
  actionDisableAwsNetworkPerformanceMetricSubscriptionRequestSchema,
  type ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest,
} from "../models/action-disable-aws-network-performance-metric-subscription-request.js";
import {
  actionEnableAwsNetworkPerformanceMetricSubscriptionRequestSchema,
  type ActionEnableAwsNetworkPerformanceMetricSubscriptionRequest,
} from "../models/action-enable-aws-network-performance-metric-subscription-request.js";
import type { Servers } from "../servers.js";

export class AwsNetworkPerformanceMetricSubscription {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Aws Network Performance Metric Subscriptions
   *
   * @remarks
   * Describes the current Infrastructure Performance metric subscriptions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAwsNetworkPerformanceMetricSubscriptions(
    request: AwsNetworkPerformanceMetricSubscription.DescribeAwsNetworkPerformanceMetricSubscriptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAwsNetworkPerformanceMetricSubscriptions"),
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
              schema: actionDescribeAwsNetworkPerformanceMetricSubscriptionsRequestSchema,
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
   * Disable Aws Network Performance Metric Subscription
   *
   * @remarks
   * Disables Infrastructure Performance metric subscriptions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableAwsNetworkPerformanceMetricSubscription(
    request: AwsNetworkPerformanceMetricSubscription.DisableAwsNetworkPerformanceMetricSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableAwsNetworkPerformanceMetricSubscription"),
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
              schema: actionDisableAwsNetworkPerformanceMetricSubscriptionRequestSchema,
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
   * Enable Aws Network Performance Metric Subscription
   *
   * @remarks
   * Enables Infrastructure Performance subscriptions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableAwsNetworkPerformanceMetricSubscription(
    request: AwsNetworkPerformanceMetricSubscription.EnableAwsNetworkPerformanceMetricSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableAwsNetworkPerformanceMetricSubscription"),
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
              schema: actionEnableAwsNetworkPerformanceMetricSubscriptionRequestSchema,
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

export namespace AwsNetworkPerformanceMetricSubscription {
  export type DescribeAwsNetworkPerformanceMetricSubscriptionsRequestParams = {
    body2: ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRequest;
  };

  export type DisableAwsNetworkPerformanceMetricSubscriptionRequestParams = {
    body2: ActionDisableAwsNetworkPerformanceMetricSubscriptionRequest;
  };

  export type EnableAwsNetworkPerformanceMetricSubscriptionRequestParams = {
    body2: ActionEnableAwsNetworkPerformanceMetricSubscriptionRequest;
  };
}
