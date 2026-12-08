import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreatePlacementGroupRequestSchema,
  type ActionCreatePlacementGroupRequest,
} from "../models/action-create-placement-group-request.js";
import {
  actionDeletePlacementGroupRequestSchema,
  type ActionDeletePlacementGroupRequest,
} from "../models/action-delete-placement-group-request.js";
import {
  actionDescribePlacementGroupsRequestSchema,
  type ActionDescribePlacementGroupsRequest,
} from "../models/action-describe-placement-groups-request.js";
import type { Servers } from "../servers.js";

export class PlacementGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Placement Group
   *
   * @remarks
   * Creates a placement group in which to launch instances. The strategy of the placement group
   * determines how the instances are organized within the group. A cluster placement group is a
   * logical grouping of instances within a single Availability Zone that benefit from low network
   * latency, high network throughput. A spread placement group places instances on distinct
   * hardware. A partition placement group places groups of instances in different partitions, where
   * instances in one partition do not share the same hardware with instances in another partition.
   * A precision-time placement group places instances on supported hardware with direct access to
   * high-precision time sources in Amazon Web Services infrastructure. For more information, see
   * Placement groups in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPlacementGroup(
    request: PlacementGroupApi.CreatePlacementGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreatePlacementGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreatePlacementGroupRequestSchema }],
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
   * Delete Placement Group
   *
   * @remarks
   * Deletes the specified placement group. You must terminate all instances in the placement group
   * before you can delete the placement group. You cannot delete a placement group that is a parent
   * of a cluster placement group. Delete the cluster placement groups first. For more information,
   * see Placement groups in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePlacementGroup(
    request: PlacementGroupApi.DeletePlacementGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeletePlacementGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeletePlacementGroupRequestSchema }],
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
   * Describe Placement Groups
   *
   * @remarks
   * Describes the specified placement groups or all of your placement groups. To describe a
   * specific placement group that is shared with your account, you must specify the ID of the
   * placement group using the GroupId parameter. Specifying the name of a shared placement group
   * using the GroupNames parameter will result in an error. For more information, see Placement
   * groups in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePlacementGroups(
    request: PlacementGroupApi.DescribePlacementGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePlacementGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribePlacementGroupsRequestSchema }],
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

export namespace PlacementGroupApi {
  export type CreatePlacementGroupRequestParams = {
    body2: ActionCreatePlacementGroupRequest;
  };

  export type DeletePlacementGroupRequestParams = {
    body2: ActionDeletePlacementGroupRequest;
  };

  export type DescribePlacementGroupsRequestParams = {
    body2: ActionDescribePlacementGroupsRequest;
  };
}
