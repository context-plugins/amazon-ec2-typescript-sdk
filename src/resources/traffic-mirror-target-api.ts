import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTrafficMirrorTargetRequestSchema,
  type ActionCreateTrafficMirrorTargetRequest,
} from "../models/action-create-traffic-mirror-target-request.js";
import {
  actionDeleteTrafficMirrorTargetRequestSchema,
  type ActionDeleteTrafficMirrorTargetRequest,
} from "../models/action-delete-traffic-mirror-target-request.js";
import {
  actionDescribeTrafficMirrorTargetsRequestSchema,
  type ActionDescribeTrafficMirrorTargetsRequest,
} from "../models/action-describe-traffic-mirror-targets-request.js";
import type { Servers } from "../servers.js";

export class TrafficMirrorTargetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Traffic Mirror Target
   *
   * @remarks
   * Creates a target for your Traffic Mirror session. A Traffic Mirror target is the destination
   * for mirrored traffic. The Traffic Mirror source and the Traffic Mirror target (monitoring
   * appliances) can be in the same VPC, or in different VPCs connected via VPC peering or a transit
   * gateway. A Traffic Mirror target can be a network interface, a Network Load Balancer, or a
   * Gateway Load Balancer endpoint. To use the target in a Traffic Mirror session, use
   * CreateTrafficMirrorSession.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrafficMirrorTarget(
    request: TrafficMirrorTargetApi.CreateTrafficMirrorTargetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTrafficMirrorTarget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTrafficMirrorTargetRequestSchema },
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
   * Delete Traffic Mirror Target
   *
   * @remarks
   * Deletes the specified Traffic Mirror target. You cannot delete a Traffic Mirror target that is
   * in use by a Traffic Mirror session.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrafficMirrorTarget(
    request: TrafficMirrorTargetApi.DeleteTrafficMirrorTargetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTrafficMirrorTarget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTrafficMirrorTargetRequestSchema },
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
   * Describe Traffic Mirror Targets
   *
   * @remarks
   * Information about one or more Traffic Mirror targets.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTrafficMirrorTargets(
    request: TrafficMirrorTargetApi.DescribeTrafficMirrorTargetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrafficMirrorTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTrafficMirrorTargetsRequestSchema },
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

export namespace TrafficMirrorTargetApi {
  export type CreateTrafficMirrorTargetRequestParams = {
    body2: ActionCreateTrafficMirrorTargetRequest;
  };

  export type DeleteTrafficMirrorTargetRequestParams = {
    body2: ActionDeleteTrafficMirrorTargetRequest;
  };

  export type DescribeTrafficMirrorTargetsRequestParams = {
    body2: ActionDescribeTrafficMirrorTargetsRequest;
  };
}
