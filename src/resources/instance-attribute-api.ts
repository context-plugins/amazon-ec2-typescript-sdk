import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeInstanceAttributeRequestSchema,
  type ActionDescribeInstanceAttributeRequest,
} from "../models/action-describe-instance-attribute-request.js";
import {
  actionModifyInstanceAttributeRequestSchema,
  type ActionModifyInstanceAttributeRequest,
} from "../models/action-modify-instance-attribute-request.js";
import {
  actionResetInstanceAttributeRequestSchema,
  type ActionResetInstanceAttributeRequest,
} from "../models/action-reset-instance-attribute-request.js";
import type { Servers } from "../servers.js";

export class InstanceAttributeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Instance Attribute
   *
   * @remarks
   * Describes the specified attribute of the specified instance. You can specify only one attribute
   * at a time. Available attributes include SQL license exemption configuration for instances
   * registered with the SQL LE service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceAttribute(
    request: InstanceAttributeApi.DescribeInstanceAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceAttributeRequestSchema },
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
   * Modify Instance Attribute
   *
   * @remarks
   * Modifies the specified attribute of the specified instance. You can specify only one attribute
   * at a time. Note: Using this action to change the security groups associated with an elastic
   * network interface (ENI) attached to an instance can result in an error if the instance has more
   * than one ENI. To change the security groups associated with an ENI attached to an instance that
   * has multiple ENIs, we recommend that you use the ModifyNetworkInterfaceAttribute action. To
   * modify some attributes, the instance must be stopped. For more information, see Modify a
   * stopped instance in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceAttribute(
    request: InstanceAttributeApi.ModifyInstanceAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyInstanceAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyInstanceAttributeRequestSchema }],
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
   * Reset Instance Attribute
   *
   * @remarks
   * Resets an attribute of an instance to its default value. To reset the kernel or ramdisk, the
   * instance must be in a stopped state. To reset the sourceDestCheck, the instance can be either
   * running or stopped. The sourceDestCheck attribute controls whether source/destination checking
   * is enabled. The default value is true, which means checking is enabled. This value must be
   * false for a NAT instance to perform NAT. For more information, see NAT instances in the Amazon
   * VPC User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetInstanceAttribute(
    request: InstanceAttributeApi.ResetInstanceAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetInstanceAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetInstanceAttributeRequestSchema }],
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

export namespace InstanceAttributeApi {
  export type DescribeInstanceAttributeRequestParams = {
    body2: ActionDescribeInstanceAttributeRequest;
  };

  export type ModifyInstanceAttributeRequestParams = {
    body2: ActionModifyInstanceAttributeRequest;
  };

  export type ResetInstanceAttributeRequestParams = {
    body2: ActionResetInstanceAttributeRequest;
  };
}
