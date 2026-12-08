import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeImageAttributeRequestSchema,
  type ActionDescribeImageAttributeRequest,
} from "../models/action-describe-image-attribute-request.js";
import {
  actionModifyImageAttributeRequestSchema,
  type ActionModifyImageAttributeRequest,
} from "../models/action-modify-image-attribute-request.js";
import {
  actionResetImageAttributeRequestSchema,
  type ActionResetImageAttributeRequest,
} from "../models/action-reset-image-attribute-request.js";
import type { Servers } from "../servers.js";

export class ImageAttributeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Image Attribute
   *
   * @remarks
   * Describes the specified attribute of the specified AMI. You can specify only one attribute at a
   * time. The order of the elements in the response, including those within nested structures,
   * might vary. Applications should not assume the elements appear in a particular order.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageAttribute(
    request: ImageAttributeApi.DescribeImageAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeImageAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeImageAttributeRequestSchema }],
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
   * Modify Image Attribute
   *
   * @remarks
   * Modifies the specified attribute of the specified AMI. You can specify only one attribute at a
   * time. To specify the attribute, you can use the Attribute parameter, or one of the following
   * parameters: Description, ImdsSupport, or LaunchPermission. Images with an Amazon Web Services
   * Marketplace product code cannot be made public. To enable the SriovNetSupport enhanced
   * networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from
   * the instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyImageAttribute(
    request: ImageAttributeApi.ModifyImageAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyImageAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyImageAttributeRequestSchema }],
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
   * Reset Image Attribute
   *
   * @remarks
   * Resets an attribute of an AMI to its default value.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetImageAttribute(
    request: ImageAttributeApi.ResetImageAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetImageAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetImageAttributeRequestSchema }],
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

export namespace ImageAttributeApi {
  export type DescribeImageAttributeRequestParams = {
    body2: ActionDescribeImageAttributeRequest;
  };

  export type ModifyImageAttributeRequestParams = {
    body2: ActionModifyImageAttributeRequest;
  };

  export type ResetImageAttributeRequestParams = {
    body2: ActionResetImageAttributeRequest;
  };
}
