import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTrafficMirrorFilterRequestSchema,
  type ActionCreateTrafficMirrorFilterRequest,
} from "../models/action-create-traffic-mirror-filter-request.js";
import {
  actionDeleteTrafficMirrorFilterRequestSchema,
  type ActionDeleteTrafficMirrorFilterRequest,
} from "../models/action-delete-traffic-mirror-filter-request.js";
import {
  actionDescribeTrafficMirrorFiltersRequestSchema,
  type ActionDescribeTrafficMirrorFiltersRequest,
} from "../models/action-describe-traffic-mirror-filters-request.js";
import type { Servers } from "../servers.js";

export class TrafficMirrorFilterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Traffic Mirror Filter
   *
   * @remarks
   * Creates a Traffic Mirror filter. A Traffic Mirror filter is a set of rules that defines the
   * traffic to mirror. By default, no traffic is mirrored. To mirror traffic, use
   * CreateTrafficMirrorFilterRule to add Traffic Mirror rules to the filter. The rules you add
   * define what traffic gets mirrored. You can also use ModifyTrafficMirrorFilterNetworkServices to
   * mirror supported network services.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrafficMirrorFilter(
    request: TrafficMirrorFilterApi.CreateTrafficMirrorFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTrafficMirrorFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateTrafficMirrorFilterRequestSchema },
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
   * Delete Traffic Mirror Filter
   *
   * @remarks
   * Deletes the specified Traffic Mirror filter. You cannot delete a Traffic Mirror filter that is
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
  deleteTrafficMirrorFilter(
    request: TrafficMirrorFilterApi.DeleteTrafficMirrorFilterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTrafficMirrorFilter"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteTrafficMirrorFilterRequestSchema },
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
   * Describe Traffic Mirror Filters
   *
   * @remarks
   * Describes one or more Traffic Mirror filters.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTrafficMirrorFilters(
    request: TrafficMirrorFilterApi.DescribeTrafficMirrorFiltersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrafficMirrorFilters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTrafficMirrorFiltersRequestSchema },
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

export namespace TrafficMirrorFilterApi {
  export type CreateTrafficMirrorFilterRequestParams = {
    body2: ActionCreateTrafficMirrorFilterRequest;
  };

  export type DeleteTrafficMirrorFilterRequestParams = {
    body2: ActionDeleteTrafficMirrorFilterRequest;
  };

  export type DescribeTrafficMirrorFiltersRequestParams = {
    body2: ActionDescribeTrafficMirrorFiltersRequest;
  };
}
