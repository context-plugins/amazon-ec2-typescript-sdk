import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAssociateApplicationStatusCheckRequestSchema,
  type ActionAssociateApplicationStatusCheckRequest,
} from "../models/action-associate-application-status-check-request.js";
import {
  actionCreateApplicationStatusCheckRequestSchema,
  type ActionCreateApplicationStatusCheckRequest,
} from "../models/action-create-application-status-check-request.js";
import {
  actionDeleteApplicationStatusCheckRequestSchema,
  type ActionDeleteApplicationStatusCheckRequest,
} from "../models/action-delete-application-status-check-request.js";
import {
  actionDescribeApplicationStatusChecksRequestSchema,
  type ActionDescribeApplicationStatusChecksRequest,
} from "../models/action-describe-application-status-checks-request.js";
import {
  actionDisassociateApplicationStatusCheckRequestSchema,
  type ActionDisassociateApplicationStatusCheckRequest,
} from "../models/action-disassociate-application-status-check-request.js";
import {
  actionModifyApplicationStatusCheckRequestSchema,
  type ActionModifyApplicationStatusCheckRequest,
} from "../models/action-modify-application-status-check-request.js";
import type { Servers } from "../servers.js";

export class ApplicationStatusCheck {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Application Status Check
   *
   * @remarks
   * Associates an application status check with instances or tags. Once you create an association,
   * health monitoring automatically begins for the specified instances or for instances that match
   * the specified tags. The following rules apply: You must specify either TargetTagAssociations or
   * InstanceIds, but not both. Specifying both results in an InvalidParameterCombination error. You
   * must own the application status check. The check must already exist in your account. You must
   * not leave tag keys blank. You can create a maximum of 50 tag associations for each application
   * status check. You can use DisassociateApplicationStatusCheck to remove associations. You can
   * associate tags so that the application status check automatically monitors all current and
   * future instances that have the specified tags.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateApplicationStatusCheck(
    request: ApplicationStatusCheck.AssociateApplicationStatusCheckRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AssociateApplicationStatusCheck"),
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
              schema: actionAssociateApplicationStatusCheckRequestSchema,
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
   * Create Application Status Check
   *
   * @remarks
   * Creates an application status check for monitoring the health of applications running on your
   * instances. You can configure the protocol, port, path, and thresholds for the health check. The
   * following rules apply: You can create a maximum of 50 application status checks for each
   * account. You must associate the check with instances or tags using
   * AssociateApplicationStatusCheck before health checks start. You must set the Timeout value to
   * less than the Interval value. You must start the Path with a forward slash (/). Default: /. You
   * can specify Aggregation as included or excluded. If you do not specify a value, it defaults to
   * included, which means the check contributes to the instance-level application status. You can
   * use the following default values: Interval is 60 seconds, Timeout is 6 seconds,
   * FailureThreshold is 2, SuccessThreshold is 2, StatusCodeMatcher is 200,
   * InitializationGracePeriodSeconds is 300 seconds. You can tag the application status check
   * during creation. For more information, see Tag your Amazon EC2 resources.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApplicationStatusCheck(
    request: ApplicationStatusCheck.CreateApplicationStatusCheckRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateApplicationStatusCheck"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateApplicationStatusCheckRequestSchema },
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
   * Delete Application Status Check
   *
   * @remarks
   * Deletes an application status check. The following rules apply: Deleting a check automatically
   * removes all of its associations. Use DescribeApplicationStatusChecks to view existing checks
   * before deleting.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApplicationStatusCheck(
    request: ApplicationStatusCheck.DeleteApplicationStatusCheckRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteApplicationStatusCheck"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteApplicationStatusCheckRequestSchema },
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
   * Describe Application Status Checks
   *
   * @remarks
   * Describes application status checks, including configuration details such as protocol, port,
   * path, thresholds, and associations. Results are paginated. Use the NextToken parameter to
   * retrieve additional results. The following rules apply: If you do not specify any application
   * status check IDs, all checks in your account are returned. Use DescribeApplicationStatus to see
   * the actual health status of instances.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeApplicationStatusChecks(
    request: ApplicationStatusCheck.DescribeApplicationStatusChecksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeApplicationStatusChecks"),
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
              schema: actionDescribeApplicationStatusChecksRequestSchema,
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
   * Disassociate Application Status Check
   *
   * @remarks
   * Disassociates an application status check from instances or tags. After disassociation, health
   * monitoring stops for the affected instances. The following rules apply: You must specify either
   * TargetTagAssociations or InstanceIds, but not both. Specifying both results in an
   * InvalidParameterCombination error. The application status check must already exist and belong
   * to your account. Tag keys must not be blank.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateApplicationStatusCheck(
    request: ApplicationStatusCheck.DisassociateApplicationStatusCheckRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisassociateApplicationStatusCheck"),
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
              schema: actionDisassociateApplicationStatusCheckRequestSchema,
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
   * Modify Application Status Check
   *
   * @remarks
   * Modifies an existing application status check. You can update the protocol, port, path,
   * thresholds, and other configuration settings. The following rules apply: The application status
   * check must exist and belong to your account. Changes take effect on the next health check
   * interval.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyApplicationStatusCheck(
    request: ApplicationStatusCheck.ModifyApplicationStatusCheckRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyApplicationStatusCheck"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyApplicationStatusCheckRequestSchema },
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

export namespace ApplicationStatusCheck {
  export type AssociateApplicationStatusCheckRequestParams = {
    body2: ActionAssociateApplicationStatusCheckRequest;
  };

  export type CreateApplicationStatusCheckRequestParams = {
    body2: ActionCreateApplicationStatusCheckRequest;
  };

  export type DeleteApplicationStatusCheckRequestParams = {
    body2: ActionDeleteApplicationStatusCheckRequest;
  };

  export type DescribeApplicationStatusChecksRequestParams = {
    body2: ActionDescribeApplicationStatusChecksRequest;
  };

  export type DisassociateApplicationStatusCheckRequestParams = {
    body2: ActionDisassociateApplicationStatusCheckRequest;
  };

  export type ModifyApplicationStatusCheckRequestParams = {
    body2: ActionModifyApplicationStatusCheckRequest;
  };
}
