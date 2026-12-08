import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTrafficMirrorFilterRuleRequestSchema,
  type ActionCreateTrafficMirrorFilterRuleRequest,
} from "../models/action-create-traffic-mirror-filter-rule-request.js";
import {
  actionDeleteTrafficMirrorFilterRuleRequestSchema,
  type ActionDeleteTrafficMirrorFilterRuleRequest,
} from "../models/action-delete-traffic-mirror-filter-rule-request.js";
import {
  actionDescribeTrafficMirrorFilterRulesRequestSchema,
  type ActionDescribeTrafficMirrorFilterRulesRequest,
} from "../models/action-describe-traffic-mirror-filter-rules-request.js";
import {
  actionModifyTrafficMirrorFilterRuleRequestSchema,
  type ActionModifyTrafficMirrorFilterRuleRequest,
} from "../models/action-modify-traffic-mirror-filter-rule-request.js";
import type { Servers } from "../servers.js";

export class TrafficMirrorFilterRuleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Traffic Mirror Filter Rule
   *
   * @remarks
   * Creates a Traffic Mirror filter rule. A Traffic Mirror rule defines the Traffic Mirror source
   * traffic to mirror. You need the Traffic Mirror filter ID when you create the rule.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrafficMirrorFilterRule(
    request: TrafficMirrorFilterRuleApi.CreateTrafficMirrorFilterRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTrafficMirrorFilterRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTrafficMirrorFilterRuleRequestSchema },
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
   * Delete Traffic Mirror Filter Rule
   *
   * @remarks
   * Deletes the specified Traffic Mirror rule.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrafficMirrorFilterRule(
    request: TrafficMirrorFilterRuleApi.DeleteTrafficMirrorFilterRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTrafficMirrorFilterRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTrafficMirrorFilterRuleRequestSchema },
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
   * Describe Traffic Mirror Filter Rules
   *
   * @remarks
   * Describe traffic mirror filters that determine the traffic that is mirrored.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTrafficMirrorFilterRules(
    request: TrafficMirrorFilterRuleApi.DescribeTrafficMirrorFilterRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrafficMirrorFilterRules"),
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
              schema: actionDescribeTrafficMirrorFilterRulesRequestSchema,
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
   * Modify Traffic Mirror Filter Rule
   *
   * @remarks
   * Modifies the specified Traffic Mirror rule. DestinationCidrBlock and SourceCidrBlock must both
   * be an IPv4 range or an IPv6 range.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTrafficMirrorFilterRule(
    request: TrafficMirrorFilterRuleApi.ModifyTrafficMirrorFilterRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTrafficMirrorFilterRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyTrafficMirrorFilterRuleRequestSchema },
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

export namespace TrafficMirrorFilterRuleApi {
  export type CreateTrafficMirrorFilterRuleRequestParams = {
    body2: ActionCreateTrafficMirrorFilterRuleRequest;
  };

  export type DeleteTrafficMirrorFilterRuleRequestParams = {
    body2: ActionDeleteTrafficMirrorFilterRuleRequest;
  };

  export type DescribeTrafficMirrorFilterRulesRequestParams = {
    body2: ActionDescribeTrafficMirrorFilterRulesRequest;
  };

  export type ModifyTrafficMirrorFilterRuleRequestParams = {
    body2: ActionModifyTrafficMirrorFilterRuleRequest;
  };
}
