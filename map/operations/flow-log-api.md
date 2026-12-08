<!-- Generated file — do not edit; regenerated with the SDK. -->

# FlowLogApi — operations

Accessor: `client.flowLogApi` · Source: `src/resources/flow-log-api.ts` · 3 operations · Request types: namespace `FlowLogApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFlowLogs

- **Signature**: `createFlowLogs(request: FlowLogApi.CreateFlowLogsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateFlowLogs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FlowLogApi.CreateFlowLogsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateFlowLogsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateFlowLogsRequest` | `actionCreateFlowLogsRequestSchema` | `src/models/action-create-flow-logs-request.ts` |

### deleteFlowLogs

- **Signature**: `deleteFlowLogs(request: FlowLogApi.DeleteFlowLogsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DeleteFlowLogs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FlowLogApi.DeleteFlowLogsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteFlowLogsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteFlowLogsRequest` | `actionDeleteFlowLogsRequestSchema` | `src/models/action-delete-flow-logs-request.ts` |

### describeFlowLogs

- **Signature**: `describeFlowLogs(request: FlowLogApi.DescribeFlowLogsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeFlowLogs`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `FlowLogApi.DescribeFlowLogsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeFlowLogsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeFlowLogsRequest` | `actionDescribeFlowLogsRequestSchema` | `src/models/action-describe-flow-logs-request.ts` |

