import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateInstanceEventWindowRequestSchema,
  type ActionAssociateInstanceEventWindowRequest,
} from "../models/action-associate-instance-event-window-request.js";
import {
  actionCreateInstanceEventWindowRequestSchema,
  type ActionCreateInstanceEventWindowRequest,
} from "../models/action-create-instance-event-window-request.js";
import {
  actionDeleteInstanceEventWindowRequestSchema,
  type ActionDeleteInstanceEventWindowRequest,
} from "../models/action-delete-instance-event-window-request.js";
import {
  actionDescribeInstanceEventWindowsRequestSchema,
  type ActionDescribeInstanceEventWindowsRequest,
} from "../models/action-describe-instance-event-windows-request.js";
import {
  actionDisassociateInstanceEventWindowRequestSchema,
  type ActionDisassociateInstanceEventWindowRequest,
} from "../models/action-disassociate-instance-event-window-request.js";
import {
  actionModifyInstanceEventWindowRequestSchema,
  type ActionModifyInstanceEventWindowRequest,
} from "../models/action-modify-instance-event-window-request.js";
import type { Servers } from "../servers.js";

export class InstanceEventWindowApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Instance Event Window
   *
   * @remarks
   * Associates one or more targets with an event window. Only one type of target (instance IDs,
   * Dedicated Host IDs, or tags) can be specified with an event window. For more information, see
   * Define event windows for scheduled events in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateInstanceEventWindow(
    request: InstanceEventWindowApi.AssociateInstanceEventWindowRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateInstanceEventWindow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAssociateInstanceEventWindowRequestSchema },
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
   * Create Instance Event Window
   *
   * @remarks
   * Creates an event window in which scheduled events for the associated Amazon EC2 instances can
   * run. You can define either a set of time ranges or a cron expression when creating the event
   * window, but not both. All event window times are in UTC. You can create up to 200 event windows
   * per Amazon Web Services Region. When you create the event window, targets (instance IDs,
   * Dedicated Host IDs, or tags) are not yet associated with it. To ensure that the event window
   * can be used, you must associate one or more targets with it by using the
   * AssociateInstanceEventWindow API. Event windows are applicable only for scheduled events that
   * stop, reboot, or terminate instances. Event windows are not applicable for: Expedited scheduled
   * events and network maintenance events. Unscheduled maintenance such as AutoRecovery and
   * unplanned reboots. For more information, see Define event windows for scheduled events in the
   * Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInstanceEventWindow(
    request: InstanceEventWindowApi.CreateInstanceEventWindowRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateInstanceEventWindow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateInstanceEventWindowRequestSchema },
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
   * Delete Instance Event Window
   *
   * @remarks
   * Deletes the specified event window. For more information, see Define event windows for
   * scheduled events in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstanceEventWindow(
    request: InstanceEventWindowApi.DeleteInstanceEventWindowRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteInstanceEventWindow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteInstanceEventWindowRequestSchema },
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
   * Describe Instance Event Windows
   *
   * @remarks
   * Describes the specified event windows or all event windows. If you specify event window IDs,
   * the output includes information for only the specified event windows. If you specify filters,
   * the output includes information for only those event windows that meet the filter criteria. If
   * you do not specify event windows IDs or filters, the output includes information for all event
   * windows, which can affect performance. We recommend that you use pagination to ensure that the
   * operation returns quickly and successfully. For more information, see Define event windows for
   * scheduled events in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceEventWindows(
    request: InstanceEventWindowApi.DescribeInstanceEventWindowsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceEventWindows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceEventWindowsRequestSchema },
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
   * Disassociate Instance Event Window
   *
   * @remarks
   * Disassociates one or more targets from an event window. For more information, see Define event
   * windows for scheduled events in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateInstanceEventWindow(
    request: InstanceEventWindowApi.DisassociateInstanceEventWindowRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateInstanceEventWindow"),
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
              schema: actionDisassociateInstanceEventWindowRequestSchema,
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
   * Modify Instance Event Window
   *
   * @remarks
   * Modifies the specified event window. You can define either a set of time ranges or a cron
   * expression when modifying the event window, but not both. To modify the targets associated with
   * the event window, use the AssociateInstanceEventWindow and DisassociateInstanceEventWindow API.
   * If Amazon Web Services has already scheduled an event, modifying an event window won't change
   * the time of the scheduled event. For more information, see Define event windows for scheduled
   * events in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceEventWindow(
    request: InstanceEventWindowApi.ModifyInstanceEventWindowRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceEventWindow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyInstanceEventWindowRequestSchema },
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

export namespace InstanceEventWindowApi {
  export type AssociateInstanceEventWindowRequestParams = {
    body2: ActionAssociateInstanceEventWindowRequest;
  };

  export type CreateInstanceEventWindowRequestParams = {
    body2: ActionCreateInstanceEventWindowRequest;
  };

  export type DeleteInstanceEventWindowRequestParams = {
    body2: ActionDeleteInstanceEventWindowRequest;
  };

  export type DescribeInstanceEventWindowsRequestParams = {
    body2: ActionDescribeInstanceEventWindowsRequest;
  };

  export type DisassociateInstanceEventWindowRequestParams = {
    body2: ActionDisassociateInstanceEventWindowRequest;
  };

  export type ModifyInstanceEventWindowRequestParams = {
    body2: ActionModifyInstanceEventWindowRequest;
  };
}
