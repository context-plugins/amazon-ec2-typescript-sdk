import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateVpcEndpointConnectionNotificationRequestSchema,
  type ActionCreateVpcEndpointConnectionNotificationRequest,
} from "../models/action-create-vpc-endpoint-connection-notification-request.js";
import {
  actionDeleteVpcEndpointConnectionNotificationsRequestSchema,
  type ActionDeleteVpcEndpointConnectionNotificationsRequest,
} from "../models/action-delete-vpc-endpoint-connection-notifications-request.js";
import {
  actionDescribeVpcEndpointConnectionNotificationsRequestSchema,
  type ActionDescribeVpcEndpointConnectionNotificationsRequest,
} from "../models/action-describe-vpc-endpoint-connection-notifications-request.js";
import {
  actionModifyVpcEndpointConnectionNotificationRequestSchema,
  type ActionModifyVpcEndpointConnectionNotificationRequest,
} from "../models/action-modify-vpc-endpoint-connection-notification-request.js";
import type { Servers } from "../servers.js";

export class VpcEndpointConnectionNotification {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Vpc Endpoint Connection Notification
   *
   * @remarks
   * Creates a connection notification for a specified VPC endpoint or VPC endpoint service. A
   * connection notification notifies you of specific endpoint events. You must create an SNS topic
   * to receive notifications. For more information, see Creating an Amazon SNS topic in the Amazon
   * SNS Developer Guide. You can create a connection notification for interface endpoints only.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVpcEndpointConnectionNotification(
    request: VpcEndpointConnectionNotification.CreateVpcEndpointConnectionNotificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateVpcEndpointConnectionNotification"),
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
              schema: actionCreateVpcEndpointConnectionNotificationRequestSchema,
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
   * Delete Vpc Endpoint Connection Notifications
   *
   * @remarks
   * Deletes the specified VPC endpoint connection notifications.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVpcEndpointConnectionNotifications(
    request: VpcEndpointConnectionNotification.DeleteVpcEndpointConnectionNotificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteVpcEndpointConnectionNotifications"),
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
              schema: actionDeleteVpcEndpointConnectionNotificationsRequestSchema,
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
   * Describe Vpc Endpoint Connection Notifications
   *
   * @remarks
   * Describes the connection notifications for VPC endpoints and VPC endpoint services.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVpcEndpointConnectionNotifications(
    request: VpcEndpointConnectionNotification.DescribeVpcEndpointConnectionNotificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeVpcEndpointConnectionNotifications"),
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
              schema: actionDescribeVpcEndpointConnectionNotificationsRequestSchema,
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
   * Modify Vpc Endpoint Connection Notification
   *
   * @remarks
   * Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the
   * SNS topic for the notification, or the events for which to be notified.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyVpcEndpointConnectionNotification(
    request: VpcEndpointConnectionNotification.ModifyVpcEndpointConnectionNotificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyVpcEndpointConnectionNotification"),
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
              schema: actionModifyVpcEndpointConnectionNotificationRequestSchema,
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

export namespace VpcEndpointConnectionNotification {
  export type CreateVpcEndpointConnectionNotificationRequestParams = {
    body2: ActionCreateVpcEndpointConnectionNotificationRequest;
  };

  export type DeleteVpcEndpointConnectionNotificationsRequestParams = {
    body2: ActionDeleteVpcEndpointConnectionNotificationsRequest;
  };

  export type DescribeVpcEndpointConnectionNotificationsRequestParams = {
    body2: ActionDescribeVpcEndpointConnectionNotificationsRequest;
  };

  export type ModifyVpcEndpointConnectionNotificationRequestParams = {
    body2: ActionModifyVpcEndpointConnectionNotificationRequest;
  };
}
