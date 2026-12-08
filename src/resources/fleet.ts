import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateFleetRequestSchema,
  type ActionCreateFleetRequest,
} from "../models/action-create-fleet-request.js";
import {
  actionDeleteFleetsRequestSchema,
  type ActionDeleteFleetsRequest,
} from "../models/action-delete-fleets-request.js";
import {
  actionDescribeFleetsRequestSchema,
  type ActionDescribeFleetsRequest,
} from "../models/action-describe-fleets-request.js";
import {
  actionModifyFleetRequestSchema,
  type ActionModifyFleetRequest,
} from "../models/action-modify-fleet-request.js";
import type { Servers } from "../servers.js";

export class Fleet {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Fleet
   *
   * @remarks
   * Creates an EC2 Fleet that contains the configuration information for On-Demand Instances and
   * Spot Instances. Instances are launched immediately if there is available capacity. A single EC2
   * Fleet can include multiple launch specifications that vary by instance type, AMI, Availability
   * Zone, or subnet. For more information, see EC2 Fleet in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFleet(
    request: Fleet.CreateFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateFleetRequestSchema }],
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
   * Delete Fleets
   *
   * @remarks
   * Deletes the specified EC2 Fleet request. After you delete an EC2 Fleet request, it launches no
   * new instances. You must also specify whether a deleted EC2 Fleet request should terminate its
   * instances. If you choose to terminate the instances, the EC2 Fleet request enters the
   * deleted_terminating state. Otherwise, it enters the deleted_running state, and the instances
   * continue to run until they are interrupted or you terminate them manually. A deleted instant
   * fleet with running instances is not supported. When you delete an instant fleet, Amazon EC2
   * automatically terminates all its instances. For fleets with more than 1000 instances, the
   * deletion request might fail. If your fleet has more than 1000 instances, first terminate most
   * of the instances manually, leaving 1000 or fewer. Then delete the fleet, and the remaining
   * instances will be terminated automatically. Terminating an instance is permanent and
   * irreversible. After you terminate an instance, you can no longer connect to it, and it can't be
   * recovered. All attached Amazon EBS volumes that are configured to be deleted on termination are
   * also permanently deleted and can't be recovered. All data stored on instance store volumes is p
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFleets(
    request: Fleet.DeleteFleetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteFleets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteFleetsRequestSchema }],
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
   * Describe Fleets
   *
   * @remarks
   * Describes the specified EC2 Fleet or all of your EC2 Fleets. If a fleet is of type instant, you
   * must specify the fleet ID in the request, otherwise the fleet does not appear in the response.
   * For more information, see Describe your EC2 Fleet in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleets(
    request: Fleet.DescribeFleetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeFleets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeFleetsRequestSchema }],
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
   * Modify Fleet
   *
   * @remarks
   * Modifies the specified EC2 Fleet. You can only modify an EC2 Fleet request of type maintain.
   * While the EC2 Fleet is being modified, it is in the modifying state. To scale up your EC2
   * Fleet, increase its target capacity. The EC2 Fleet launches the additional Spot Instances
   * according to the allocation strategy for the EC2 Fleet request. If the allocation strategy is
   * lowest-price, the EC2 Fleet launches instances using the Spot Instance pool with the lowest
   * price. If the allocation strategy is diversified, the EC2 Fleet distributes the instances
   * across the Spot Instance pools. If the allocation strategy is capacity-optimized, EC2 Fleet
   * launches instances from Spot Instance pools with optimal capacity for the number of instances
   * that are launching. To scale down your EC2 Fleet, decrease its target capacity. First, the EC2
   * Fleet cancels any open requests that exceed the new target capacity. You can request that the
   * EC2 Fleet terminate Spot Instances until the size of the fleet no longer exceeds the new target
   * capacity. If the allocation strategy is lowest-price, the EC2 Fleet terminates the instances
   * with the highest price per unit. If the allocation strategy is capacity-optimized, the
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyFleet(
    request: Fleet.ModifyFleetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyFleetRequestSchema }],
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

export namespace Fleet {
  export type CreateFleetRequestParams = {
    body2: ActionCreateFleetRequest;
  };

  export type DeleteFleetsRequestParams = {
    body2: ActionDeleteFleetsRequest;
  };

  export type DescribeFleetsRequestParams = {
    body2: ActionDescribeFleetsRequest;
  };

  export type ModifyFleetRequestParams = {
    body2: ActionModifyFleetRequest;
  };
}
