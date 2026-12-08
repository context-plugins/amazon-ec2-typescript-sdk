import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeNetworkInterfaceAttributeRequestSchema,
  type ActionDescribeNetworkInterfaceAttributeRequest,
} from "../models/action-describe-network-interface-attribute-request.js";
import {
  actionModifyNetworkInterfaceAttributeRequestSchema,
  type ActionModifyNetworkInterfaceAttributeRequest,
} from "../models/action-modify-network-interface-attribute-request.js";
import {
  actionResetNetworkInterfaceAttributeRequestSchema,
  type ActionResetNetworkInterfaceAttributeRequest,
} from "../models/action-reset-network-interface-attribute-request.js";
import type { Servers } from "../servers.js";

export class NetworkInterfaceAttribute {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Network Interface Attribute
   *
   * @remarks
   * Describes a network interface attribute. You can specify only one attribute at a time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNetworkInterfaceAttribute(
    request: NetworkInterfaceAttribute.DescribeNetworkInterfaceAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNetworkInterfaceAttribute"),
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
              schema: actionDescribeNetworkInterfaceAttributeRequestSchema,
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
   * Modify Network Interface Attribute
   *
   * @remarks
   * Modifies the specified network interface attribute. You can specify only one attribute at a
   * time. You can use this action to attach and detach security groups from an existing EC2
   * instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyNetworkInterfaceAttribute(
    request: NetworkInterfaceAttribute.ModifyNetworkInterfaceAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyNetworkInterfaceAttribute"),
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
              schema: actionModifyNetworkInterfaceAttributeRequestSchema,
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
   * Reset Network Interface Attribute
   *
   * @remarks
   * Resets a network interface attribute. You can specify only one attribute at a time.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetNetworkInterfaceAttribute(
    request: NetworkInterfaceAttribute.ResetNetworkInterfaceAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetNetworkInterfaceAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionResetNetworkInterfaceAttributeRequestSchema },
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

export namespace NetworkInterfaceAttribute {
  export type DescribeNetworkInterfaceAttributeRequestParams = {
    body2: ActionDescribeNetworkInterfaceAttributeRequest;
  };

  export type ModifyNetworkInterfaceAttributeRequestParams = {
    body2: ActionModifyNetworkInterfaceAttributeRequest;
  };

  export type ResetNetworkInterfaceAttributeRequestParams = {
    body2: ActionResetNetworkInterfaceAttributeRequest;
  };
}
