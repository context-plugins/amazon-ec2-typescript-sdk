import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLaunchTemplateRequestSchema,
  type ActionCreateLaunchTemplateRequest,
} from "../models/action-create-launch-template-request.js";
import {
  actionDeleteLaunchTemplateRequestSchema,
  type ActionDeleteLaunchTemplateRequest,
} from "../models/action-delete-launch-template-request.js";
import {
  actionDescribeLaunchTemplatesRequestSchema,
  type ActionDescribeLaunchTemplatesRequest,
} from "../models/action-describe-launch-templates-request.js";
import {
  actionModifyLaunchTemplateRequestSchema,
  type ActionModifyLaunchTemplateRequest,
} from "../models/action-modify-launch-template-request.js";
import type { Servers } from "../servers.js";

export class LaunchTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Launch Template
   *
   * @remarks
   * Creates a launch template. A launch template contains the parameters to launch an instance.
   * When you launch an instance using RunInstances, you can specify a launch template instead of
   * providing the launch parameters in the request. For more information, see Store instance launch
   * parameters in Amazon EC2 launch templates in the Amazon EC2 User Guide. To clone an existing
   * launch template as the basis for a new launch template, use the Amazon EC2 console. The API,
   * SDKs, and CLI do not support cloning a template. For more information, see Create a launch
   * template from an existing launch template in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLaunchTemplate(
    request: LaunchTemplates.CreateLaunchTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLaunchTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateLaunchTemplateRequestSchema }],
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
   * Delete Launch Template
   *
   * @remarks
   * Deletes a launch template. Deleting a launch template deletes all of its versions.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLaunchTemplate(
    request: LaunchTemplates.DeleteLaunchTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLaunchTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteLaunchTemplateRequestSchema }],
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
   * Describe Launch Templates
   *
   * @remarks
   * Describes one or more launch templates.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLaunchTemplates(
    request: LaunchTemplates.DescribeLaunchTemplatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLaunchTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeLaunchTemplatesRequestSchema }],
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
   * Modify Launch Template
   *
   * @remarks
   * Modifies a launch template. You can specify which version of the launch template to set as the
   * default version. When launching an instance, the default version applies when a launch template
   * version is not specified.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyLaunchTemplate(
    request: LaunchTemplates.ModifyLaunchTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyLaunchTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyLaunchTemplateRequestSchema }],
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

export namespace LaunchTemplates {
  export type CreateLaunchTemplateRequestParams = {
    body2: ActionCreateLaunchTemplateRequest;
  };

  export type DeleteLaunchTemplateRequestParams = {
    body2: ActionDeleteLaunchTemplateRequest;
  };

  export type DescribeLaunchTemplatesRequestParams = {
    body2: ActionDescribeLaunchTemplatesRequest;
  };

  export type ModifyLaunchTemplateRequestParams = {
    body2: ActionModifyLaunchTemplateRequest;
  };
}
