import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTrafficMirrorSessionRequestSchema,
  type ActionCreateTrafficMirrorSessionRequest,
} from "../models/action-create-traffic-mirror-session-request.js";
import {
  actionDeleteTrafficMirrorSessionRequestSchema,
  type ActionDeleteTrafficMirrorSessionRequest,
} from "../models/action-delete-traffic-mirror-session-request.js";
import {
  actionDescribeTrafficMirrorSessionsRequestSchema,
  type ActionDescribeTrafficMirrorSessionsRequest,
} from "../models/action-describe-traffic-mirror-sessions-request.js";
import {
  actionModifyTrafficMirrorSessionRequestSchema,
  type ActionModifyTrafficMirrorSessionRequest,
} from "../models/action-modify-traffic-mirror-session-request.js";
import type { Servers } from "../servers.js";

export class TrafficMirrorSessionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Traffic Mirror Session
   *
   * @remarks
   * Creates a Traffic Mirror session. A Traffic Mirror session actively copies packets from a
   * Traffic Mirror source to a Traffic Mirror target. Create a filter, and then assign it to the
   * session to define a subset of the traffic to mirror, for example all TCP traffic. The Traffic
   * Mirror source and the Traffic Mirror target (monitoring appliances) can be in the same VPC, or
   * in a different VPC connected via VPC peering or a transit gateway. By default, no traffic is
   * mirrored. Use CreateTrafficMirrorFilter to create filter rules that specify the traffic to
   * mirror.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrafficMirrorSession(
    request: TrafficMirrorSessionApi.CreateTrafficMirrorSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTrafficMirrorSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTrafficMirrorSessionRequestSchema },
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
   * Delete Traffic Mirror Session
   *
   * @remarks
   * Deletes the specified Traffic Mirror session.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrafficMirrorSession(
    request: TrafficMirrorSessionApi.DeleteTrafficMirrorSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTrafficMirrorSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTrafficMirrorSessionRequestSchema },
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
   * Describe Traffic Mirror Sessions
   *
   * @remarks
   * Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are
   * described. Alternatively, you can filter the results.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTrafficMirrorSessions(
    request: TrafficMirrorSessionApi.DescribeTrafficMirrorSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrafficMirrorSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTrafficMirrorSessionsRequestSchema },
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
   * Modify Traffic Mirror Session
   *
   * @remarks
   * Modifies a Traffic Mirror session.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyTrafficMirrorSession(
    request: TrafficMirrorSessionApi.ModifyTrafficMirrorSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTrafficMirrorSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyTrafficMirrorSessionRequestSchema },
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

export namespace TrafficMirrorSessionApi {
  export type CreateTrafficMirrorSessionRequestParams = {
    body2: ActionCreateTrafficMirrorSessionRequest;
  };

  export type DeleteTrafficMirrorSessionRequestParams = {
    body2: ActionDeleteTrafficMirrorSessionRequest;
  };

  export type DescribeTrafficMirrorSessionsRequestParams = {
    body2: ActionDescribeTrafficMirrorSessionsRequest;
  };

  export type ModifyTrafficMirrorSessionRequestParams = {
    body2: ActionModifyTrafficMirrorSessionRequest;
  };
}
