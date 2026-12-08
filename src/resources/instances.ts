import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeInstanceStatusRequestSchema,
  type ActionDescribeInstanceStatusRequest,
} from "../models/action-describe-instance-status-request.js";
import {
  actionDescribeInstancesRequestSchema,
  type ActionDescribeInstancesRequest,
} from "../models/action-describe-instances-request.js";
import {
  actionImportInstanceRequestSchema,
  type ActionImportInstanceRequest,
} from "../models/action-import-instance-request.js";
import {
  actionRebootInstancesRequestSchema,
  type ActionRebootInstancesRequest,
} from "../models/action-reboot-instances-request.js";
import {
  actionRunInstancesRequestSchema,
  type ActionRunInstancesRequest,
} from "../models/action-run-instances-request.js";
import {
  actionStartInstancesRequestSchema,
  type ActionStartInstancesRequest,
} from "../models/action-start-instances-request.js";
import {
  actionStopInstancesRequestSchema,
  type ActionStopInstancesRequest,
} from "../models/action-stop-instances-request.js";
import {
  actionTerminateInstancesRequestSchema,
  type ActionTerminateInstancesRequest,
} from "../models/action-terminate-instances-request.js";
import type { Servers } from "../servers.js";

export class Instances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Instance Status
   *
   * @remarks
   * Describes the status of the specified instances or all of your instances. By default, only
   * running instances are described, unless you specifically indicate to return the status of all
   * instances. Instance status includes the following components: Status checks - Amazon EC2
   * performs status checks on running EC2 instances to identify hardware and software issues. For
   * more information, see Status checks for your instances and Troubleshoot instances with failed
   * status checks in the Amazon EC2 User Guide. Application status checks - Amazon EC2 reports
   * application-level health status for instances, indicating whether applications running on the
   * instance are functioning properly. Scheduled events - Amazon EC2 can schedule events (such as
   * reboot, stop, or terminate) for your instances related to hardware issues, software updates, or
   * system maintenance. For more information, see Scheduled events for your instances in the Amazon
   * EC2 User Guide. Instance state - You can manage your instances from the moment you launch them
   * through their termination. For more information, see Instance lifecycle in the Amazon EC2 User
   * Guide. The Amazon EC2 API follows an eventual consistency model. This means t
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceStatus(
    request: Instances.DescribeInstanceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeInstanceStatusRequestSchema }],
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
   * Describe Instances
   *
   * @remarks
   * Describes the specified instances or all instances. If you specify instance IDs, the output
   * includes information for only the specified instances. If you specify filters, the output
   * includes information for only those instances that meet the filter criteria. If you do not
   * specify instance IDs or filters, the output includes information for all instances, which can
   * affect performance. We recommend that you use pagination to ensure that the operation returns
   * quickly and successfully. The response includes SQL license exemption status information for
   * instances registered with the SQL LE service, providing visibility into license exemption
   * configuration and status. If you specify an instance ID that is not valid, an error is
   * returned. If you specify an instance that you do not own, it is not included in the output.
   * Recently terminated instances might appear in the returned results. This interval is usually
   * less than one hour. If you describe instances in the rare case where an Availability Zone is
   * experiencing a service disruption and you specify instance IDs that are in the affected zone,
   * or do not specify any instance IDs at all, the call fails. If you describe instances and
   * specify
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstances(
    request: Instances.DescribeInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeInstancesRequestSchema }],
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
   * Import Instance
   *
   * @remarks
   * We recommend that you use the ImportImage API instead. For more information, see Importing a VM
   * as an image using VM Import/Export in the VM Import/Export User Guide. Creates an import
   * instance task using metadata from the specified disk image. This API action supports only
   * single-volume VMs. To import multi-volume VMs, use ImportImage instead. For information about
   * the import manifest referenced by this API action, see VM Import Manifest. This API action is
   * not supported by the Command Line Interface (CLI).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importInstance(
    request: Instances.ImportInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionImportInstanceRequestSchema }],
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
   * Reboot Instances
   *
   * @remarks
   * Requests a reboot of the specified instances. This operation is asynchronous; it only queues a
   * request to reboot the specified instances. The operation succeeds if the instances are valid
   * and belong to you. Requests to reboot terminated instances are ignored. If an instance does not
   * cleanly shut down within a few minutes, Amazon EC2 performs a hard reboot. For more information
   * about troubleshooting, see Troubleshoot an unreachable instance in the Amazon EC2 User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootInstances(
    request: Instances.RebootInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RebootInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRebootInstancesRequestSchema }],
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
   * Run Instances
   *
   * @remarks
   * Launches the specified number of instances using an AMI for which you have permissions. You can
   * specify a number of options, or leave the default options. The following rules apply: If you
   * don't specify a subnet ID, we choose a default subnet from your default VPC for you. If you
   * don't have a default VPC, you must specify a subnet ID in the request. All instances have a
   * network interface with a primary private IPv4 address. If you don't specify this address, we
   * choose one from the IPv4 range of your subnet. Not all instance types support IPv6 addresses.
   * For more information, see Instance types. If you don't specify a security group ID, we use the
   * default security group for the VPC. For more information, see Security groups. If any of the
   * AMIs have a product code attached for which the user has not subscribed, the request fails. You
   * can create a launch template, which is a resource that contains the parameters to launch an
   * instance. When you launch an instance using RunInstances, you can specify the launch template
   * instead of specifying the launch parameters. To ensure faster instance launches, break up large
   * requests into smaller batches. For example, create five separate launch re
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runInstances(
    request: Instances.RunInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RunInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRunInstancesRequestSchema }],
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
   * Start Instances
   *
   * @remarks
   * Starts an Amazon EBS-backed instance that you've previously stopped. Instances that use Amazon
   * EBS volumes as their root devices can be quickly stopped and started. When an instance is
   * stopped, the compute resources are released and you are not billed for instance usage. However,
   * your root partition Amazon EBS volume remains and continues to persist your data, and you are
   * charged for Amazon EBS volume usage. You can restart your instance at any time. Every time you
   * start your instance, Amazon EC2 charges a one-minute minimum for instance usage, and thereafter
   * charges per second for instance usage. Before stopping an instance, make sure it is in a state
   * from which it can be restarted. Stopping an instance does not preserve data stored in RAM.
   * Performing this operation on an instance that uses an instance store as its root device returns
   * an error. If you attempt to start a T3 instance with host tenancy and the unlimited CPU credit
   * option, the request fails. The unlimited CPU credit option is not supported on Dedicated Hosts.
   * Before you start the instance, either change its CPU credit option to standard, or change its
   * tenancy to default or dedicated. For more information, see Stop and
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startInstances(
    request: Instances.StartInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStartInstancesRequestSchema }],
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
   * Stop Instances
   *
   * @remarks
   * Stops an Amazon EBS-backed instance. You can restart your instance at any time using the
   * StartInstances API. For more information, see Stop and start Amazon EC2 instances in the Amazon
   * EC2 User Guide. When you stop or hibernate an instance, we shut it down. By default, this
   * includes a graceful operating system (OS) shutdown. To bypass the graceful shutdown, use the
   * skipOsShutdown parameter; however, this might risk data integrity. You can use the
   * StopInstances operation together with the Hibernate parameter to hibernate an instance if the
   * instance is enabled for hibernation and meets the hibernation prerequisites. Stopping an
   * instance doesn't preserve data stored in RAM, while hibernation does. If hibernation fails, a
   * normal shutdown occurs. For more information, see Hibernate your Amazon EC2 instance in the
   * Amazon EC2 User Guide. If your instance appears stuck in the stopping state, there might be an
   * issue with the underlying host computer. You can use the StopInstances operation together with
   * the Force parameter to force stop your instance. For more information, see Troubleshoot Amazon
   * EC2 instance stop issues in the Amazon EC2 User Guide. Stopping and hibernating an instance dif
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopInstances(
    request: Instances.StopInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StopInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStopInstancesRequestSchema }],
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
   * Terminate Instances
   *
   * @remarks
   * Terminates (deletes) the specified instances. This operation is idempotent; if you terminate an
   * instance more than once, each call succeeds. Terminating an instance is permanent and
   * irreversible. After you terminate an instance, you can no longer connect to it, and it can't be
   * recovered. All attached Amazon EBS volumes that are configured to be deleted on termination are
   * also permanently deleted and can't be recovered. All data stored on instance store volumes is
   * permanently lost. For more information, see How instance termination works. Before you
   * terminate an instance, ensure that you have backed up all data that you need to retain after
   * the termination to persistent storage. If you specify multiple instances and the request fails
   * (for example, because of a single incorrect instance ID), none of the instances are terminated.
   * If you terminate multiple instances across multiple Availability Zones, and one or more of the
   * specified instances are enabled for termination protection, the request fails with the
   * following results: The specified instances that are in the same Availability Zone as the
   * protected instance are not terminated. The specified instances that are in different Avail
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateInstances(
    request: Instances.TerminateInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TerminateInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTerminateInstancesRequestSchema }],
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

export namespace Instances {
  export type DescribeInstanceStatusRequestParams = {
    body2: ActionDescribeInstanceStatusRequest;
  };

  export type DescribeInstancesRequestParams = {
    body2: ActionDescribeInstancesRequest;
  };

  export type ImportInstanceRequestParams = {
    body2: ActionImportInstanceRequest;
  };

  export type RebootInstancesRequestParams = {
    body2: ActionRebootInstancesRequest;
  };

  export type RunInstancesRequestParams = {
    body2: ActionRunInstancesRequest;
  };

  export type StartInstancesRequestParams = {
    body2: ActionStartInstancesRequest;
  };

  export type StopInstancesRequestParams = {
    body2: ActionStopInstancesRequest;
  };

  export type TerminateInstancesRequestParams = {
    body2: ActionTerminateInstancesRequest;
  };
}
