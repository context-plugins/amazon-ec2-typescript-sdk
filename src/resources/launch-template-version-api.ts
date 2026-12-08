import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLaunchTemplateVersionRequestSchema,
  type ActionCreateLaunchTemplateVersionRequest,
} from "../models/action-create-launch-template-version-request.js";
import {
  actionDeleteLaunchTemplateVersionsRequestSchema,
  type ActionDeleteLaunchTemplateVersionsRequest,
} from "../models/action-delete-launch-template-versions-request.js";
import {
  actionDescribeLaunchTemplateVersionsRequestSchema,
  type ActionDescribeLaunchTemplateVersionsRequest,
} from "../models/action-describe-launch-template-versions-request.js";
import type { Servers } from "../servers.js";

export class LaunchTemplateVersionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Launch Template Version
   *
   * @remarks
   * Creates a new version of a launch template. You must specify an existing launch template,
   * either by name or ID. You can determine whether the new version inherits parameters from a
   * source version, and add or overwrite parameters as needed. Launch template versions are
   * numbered in the order in which they are created. You can't specify, change, or replace the
   * numbering of launch template versions. Launch templates are immutable; after you create a
   * launch template, you can't modify it. Instead, you can create a new version of the launch
   * template that includes the changes that you require. For more information, see Modify a launch
   * template (manage launch template versions) in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLaunchTemplateVersion(
    request: LaunchTemplateVersionApi.CreateLaunchTemplateVersionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLaunchTemplateVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateLaunchTemplateVersionRequestSchema },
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
   * Delete Launch Template Versions
   *
   * @remarks
   * Deletes one or more versions of a launch template. You can't delete the default version of a
   * launch template; you must first assign a different version as the default. If the default
   * version is the only version for the launch template, you must delete the entire launch template
   * using DeleteLaunchTemplate. You can delete up to 200 launch template versions in a single
   * request. To delete more than 200 versions in a single request, use DeleteLaunchTemplate, which
   * deletes the launch template and all of its versions. For more information, see Delete a launch
   * template version in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLaunchTemplateVersions(
    request: LaunchTemplateVersionApi.DeleteLaunchTemplateVersionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLaunchTemplateVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteLaunchTemplateVersionsRequestSchema },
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
   * Describe Launch Template Versions
   *
   * @remarks
   * Describes one or more versions of a specified launch template. You can describe all versions,
   * individual versions, or a range of versions. You can also describe all the latest versions or
   * all the default versions of all the launch templates in your account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLaunchTemplateVersions(
    request: LaunchTemplateVersionApi.DescribeLaunchTemplateVersionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLaunchTemplateVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeLaunchTemplateVersionsRequestSchema },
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

export namespace LaunchTemplateVersionApi {
  export type CreateLaunchTemplateVersionRequestParams = {
    body2: ActionCreateLaunchTemplateVersionRequest;
  };

  export type DeleteLaunchTemplateVersionsRequestParams = {
    body2: ActionDeleteLaunchTemplateVersionsRequest;
  };

  export type DescribeLaunchTemplateVersionsRequestParams = {
    body2: ActionDescribeLaunchTemplateVersionsRequest;
  };
}
