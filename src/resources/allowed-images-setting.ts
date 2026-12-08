import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDisableAllowedImagesSettingsRequestSchema,
  type ActionDisableAllowedImagesSettingsRequest,
} from "../models/action-disable-allowed-images-settings-request.js";
import {
  actionEnableAllowedImagesSettingsRequestSchema,
  type ActionEnableAllowedImagesSettingsRequest,
} from "../models/action-enable-allowed-images-settings-request.js";
import {
  actionGetAllowedImagesSettingsRequestSchema,
  type ActionGetAllowedImagesSettingsRequest,
} from "../models/action-get-allowed-images-settings-request.js";
import type { Servers } from "../servers.js";

export class AllowedImagesSetting {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Allowed Images Settings
   *
   * @remarks
   * Disables Allowed AMIs for your account in the specified Amazon Web Services Region. When set to
   * disabled, the image criteria in your Allowed AMIs settings do not apply, and no restrictions
   * are placed on AMI discoverability or usage. Users in your account can launch instances using
   * any public AMI or AMI shared with your account. The Allowed AMIs feature does not restrict the
   * AMIs owned by your account. Regardless of the criteria you set, the AMIs created by your
   * account will always be discoverable and usable by users in your account. For more information,
   * see Control the discovery and use of AMIs in Amazon EC2 with Allowed AMIs in Amazon EC2 User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disableAllowedImagesSettings(
    request: AllowedImagesSetting.DisableAllowedImagesSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableAllowedImagesSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableAllowedImagesSettingsRequestSchema },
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
   * Enable Allowed Images Settings
   *
   * @remarks
   * Enables Allowed AMIs for your account in the specified Amazon Web Services Region. Two values
   * are accepted: enabled: The image criteria in your Allowed AMIs settings are applied. As a
   * result, only AMIs matching these criteria are discoverable and can be used by your account to
   * launch instances. audit-mode: The image criteria in your Allowed AMIs settings are not applied.
   * No restrictions are placed on AMI discoverability or usage. Users in your account can launch
   * instances using any public AMI or AMI shared with your account. The purpose of audit-mode is to
   * indicate which AMIs will be affected when Allowed AMIs is enabled. In audit-mode, each AMI
   * displays either "ImageAllowed": true or "ImageAllowed": false to indicate whether the AMI will
   * be discoverable and available to users in the account when Allowed AMIs is enabled. The Allowed
   * AMIs feature does not restrict the AMIs owned by your account. Regardless of the criteria you
   * set, the AMIs created by your account will always be discoverable and usable by users in your
   * account. For more information, see Control the discovery and use of AMIs in Amazon EC2 with
   * Allowed AMIs in Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  enableAllowedImagesSettings(
    request: AllowedImagesSetting.EnableAllowedImagesSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableAllowedImagesSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionEnableAllowedImagesSettingsRequestSchema },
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
   * Get Allowed Images Settings
   *
   * @remarks
   * Gets the current state of the Allowed AMIs setting and the list of Allowed AMIs criteria at the
   * account level in the specified Region. The Allowed AMIs feature does not restrict the AMIs
   * owned by your account. Regardless of the criteria you set, the AMIs created by your account
   * will always be discoverable and usable by users in your account. For more information, see
   * Control the discovery and use of AMIs in Amazon EC2 with Allowed AMIs in Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllowedImagesSettings(
    request: AllowedImagesSetting.GetAllowedImagesSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetAllowedImagesSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetAllowedImagesSettingsRequestSchema },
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

export namespace AllowedImagesSetting {
  export type DisableAllowedImagesSettingsRequestParams = {
    body2: ActionDisableAllowedImagesSettingsRequest;
  };

  export type EnableAllowedImagesSettingsRequestParams = {
    body2: ActionEnableAllowedImagesSettingsRequest;
  };

  export type GetAllowedImagesSettingsRequestParams = {
    body2: ActionGetAllowedImagesSettingsRequest;
  };
}
