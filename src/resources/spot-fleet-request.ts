import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCancelSpotFleetRequestsRequestSchema,
  type ActionCancelSpotFleetRequestsRequest,
} from "../models/action-cancel-spot-fleet-requests-request.js";
import {
  actionDescribeSpotFleetRequestsRequestSchema,
  type ActionDescribeSpotFleetRequestsRequest,
} from "../models/action-describe-spot-fleet-requests-request.js";
import {
  actionModifySpotFleetRequestRequestSchema,
  type ActionModifySpotFleetRequestRequest,
} from "../models/action-modify-spot-fleet-request-request.js";
import type { Servers } from "../servers.js";

export class SpotFleetRequest {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Spot Fleet Requests
   *
   * @remarks
   * Cancels the specified Spot Fleet requests. After you cancel a Spot Fleet request, the Spot
   * Fleet launches no new instances. You must also specify whether a canceled Spot Fleet request
   * should terminate its instances. If you choose to terminate the instances, the Spot Fleet
   * request enters the cancelled_terminating state. Otherwise, the Spot Fleet request enters the
   * cancelled_running state and the instances continue to run until they are interrupted or you
   * terminate them manually. Terminating an instance is permanent and irreversible. After you
   * terminate an instance, you can no longer connect to it, and it can't be recovered. All attached
   * Amazon EBS volumes that are configured to be deleted on termination are also permanently
   * deleted and can't be recovered. All data stored on instance store volumes is permanently lost.
   * For more information, see How instance termination works. Before you terminate an instance,
   * ensure that you have backed up all data that you need to retain after the termination to
   * persistent storage. Restrictions You can delete up to 100 fleets in a single request. If you
   * exceed the specified number, no fleets are deleted.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelSpotFleetRequests(
    request: SpotFleetRequest.CancelSpotFleetRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelSpotFleetRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelSpotFleetRequestsRequestSchema }],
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
   * Describe Spot Fleet Requests
   *
   * @remarks
   * Describes your Spot Fleet requests. Spot Fleet requests are deleted 48 hours after they are
   * canceled and their instances are terminated.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpotFleetRequests(
    request: SpotFleetRequest.DescribeSpotFleetRequestsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSpotFleetRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeSpotFleetRequestsRequestSchema },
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
   * Modify Spot Fleet Request
   *
   * @remarks
   * Modifies the specified Spot Fleet request. You can only modify a Spot Fleet request of type
   * maintain. While the Spot Fleet request is being modified, it is in the modifying state. To
   * scale up your Spot Fleet, increase its target capacity. The Spot Fleet launches the additional
   * Spot Instances according to the allocation strategy for the Spot Fleet request. If the
   * allocation strategy is lowestPrice, the Spot Fleet launches instances using the Spot Instance
   * pool with the lowest price. If the allocation strategy is diversified, the Spot Fleet
   * distributes the instances across the Spot Instance pools. If the allocation strategy is
   * capacityOptimized, Spot Fleet launches instances from Spot Instance pools with optimal capacity
   * for the number of instances that are launching. To scale down your Spot Fleet, decrease its
   * target capacity. First, the Spot Fleet cancels any open requests that exceed the new target
   * capacity. You can request that the Spot Fleet terminate Spot Instances until the size of the
   * fleet no longer exceeds the new target capacity. If the allocation strategy is lowestPrice, the
   * Spot Fleet terminates the instances with the highest price per unit. If the allocation strategy
   * is
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifySpotFleetRequest(
    request: SpotFleetRequest.ModifySpotFleetRequestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifySpotFleetRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifySpotFleetRequestRequestSchema }],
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

export namespace SpotFleetRequest {
  export type CancelSpotFleetRequestsRequestParams = {
    body2: ActionCancelSpotFleetRequestsRequest;
  };

  export type DescribeSpotFleetRequestsRequestParams = {
    body2: ActionDescribeSpotFleetRequestsRequest;
  };

  export type ModifySpotFleetRequestRequestParams = {
    body2: ActionModifySpotFleetRequestRequest;
  };
}
