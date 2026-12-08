import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeregisterInstanceEventNotificationAttributesRequestSchema,
  type ActionDeregisterInstanceEventNotificationAttributesRequest,
} from "../models/action-deregister-instance-event-notification-attributes-request.js";
import {
  actionDescribeInstanceEventNotificationAttributesRequestSchema,
  type ActionDescribeInstanceEventNotificationAttributesRequest,
} from "../models/action-describe-instance-event-notification-attributes-request.js";
import {
  actionRegisterInstanceEventNotificationAttributesRequestSchema,
  type ActionRegisterInstanceEventNotificationAttributesRequest,
} from "../models/action-register-instance-event-notification-attributes-request.js";
import type { Servers } from "../servers.js";

export class InstanceEventNotificationAttribute {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Instance Event Notification Attributes
   *
   * @remarks
   * Deregisters tag keys to prevent tags that have the specified tag keys from being included in
   * scheduled event notifications for resources in the Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterInstanceEventNotificationAttributes(
    request: InstanceEventNotificationAttribute.DeregisterInstanceEventNotificationAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterInstanceEventNotificationAttributes"),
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
              schema: actionDeregisterInstanceEventNotificationAttributesRequestSchema,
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
   * Describe Instance Event Notification Attributes
   *
   * @remarks
   * Describes the tag keys that are registered to appear in scheduled event notifications for
   * resources in the current Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceEventNotificationAttributes(
    request: InstanceEventNotificationAttribute.DescribeInstanceEventNotificationAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceEventNotificationAttributes"),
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
              schema: actionDescribeInstanceEventNotificationAttributesRequestSchema,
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
   * Register Instance Event Notification Attributes
   *
   * @remarks
   * Registers a set of tag keys to include in scheduled event notifications for your resources. To
   * remove tags, use DeregisterInstanceEventNotificationAttributes.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerInstanceEventNotificationAttributes(
    request: InstanceEventNotificationAttribute.RegisterInstanceEventNotificationAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterInstanceEventNotificationAttributes"),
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
              schema: actionRegisterInstanceEventNotificationAttributesRequestSchema,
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

export namespace InstanceEventNotificationAttribute {
  export type DeregisterInstanceEventNotificationAttributesRequestParams = {
    body2: ActionDeregisterInstanceEventNotificationAttributesRequest;
  };

  export type DescribeInstanceEventNotificationAttributesRequestParams = {
    body2: ActionDescribeInstanceEventNotificationAttributesRequest;
  };

  export type RegisterInstanceEventNotificationAttributesRequestParams = {
    body2: ActionRegisterInstanceEventNotificationAttributesRequest;
  };
}
