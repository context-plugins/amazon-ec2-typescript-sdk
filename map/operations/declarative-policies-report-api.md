<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeclarativePoliciesReportApi — operations

Accessor: `client.declarativePoliciesReportApi` · Source: `src/resources/declarative-policies-report-api.ts` · 3 operations · Request types: namespace `DeclarativePoliciesReportApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelDeclarativePoliciesReport

- **Signature**: `cancelDeclarativePoliciesReport(request: DeclarativePoliciesReportApi.CancelDeclarativePoliciesReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CancelDeclarativePoliciesReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DeclarativePoliciesReportApi.CancelDeclarativePoliciesReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelDeclarativePoliciesReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelDeclarativePoliciesReportRequest` | `actionCancelDeclarativePoliciesReportRequestSchema` | `src/models/action-cancel-declarative-policies-report-request.ts` |

### describeDeclarativePoliciesReports

- **Signature**: `describeDeclarativePoliciesReports(request: DeclarativePoliciesReportApi.DescribeDeclarativePoliciesReportsRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeDeclarativePoliciesReports`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DeclarativePoliciesReportApi.DescribeDeclarativePoliciesReportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDeclarativePoliciesReportsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDeclarativePoliciesReportsRequest` | `actionDescribeDeclarativePoliciesReportsRequestSchema` | `src/models/action-describe-declarative-policies-reports-request.ts` |

### startDeclarativePoliciesReport

- **Signature**: `startDeclarativePoliciesReport(request: DeclarativePoliciesReportApi.StartDeclarativePoliciesReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=StartDeclarativePoliciesReport`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DeclarativePoliciesReportApi.StartDeclarativePoliciesReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartDeclarativePoliciesReportRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartDeclarativePoliciesReportRequest` | `actionStartDeclarativePoliciesReportRequestSchema` | `src/models/action-start-declarative-policies-report-request.ts` |

