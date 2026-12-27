# Offline BookCart QA agent projects / Dự án QA agent BookCart ngoại tuyến

Ten executable TypeScript agent projects for AI Quality Engineering Academy (#66). A deterministic planner stands in for a model; read and write tools are local mock operations, not real services. The project fixtures are original and fictional. Use Node.js 24+; no npm install, keys, internet, cloud charges or external writes.

Mười dự án agent TypeScript chạy được cho học viện AI Quality Engineering (#66). Planner xác định thay model; tool đọc/ghi mock cục bộ, không dịch vụ thật. Fixture hư cấu nguyên bản. Cần Node.js 24+; không npm install, key, internet, phí cloud hay ghi ngoài.

## Workflow / Quy trình

```mermaid
flowchart LR
 I[Fixture] --> A[Allowlisted mock read]
 A -->|Retry within budget| A
 A --> B[Deterministic planner]
 B --> C[Preview report + hash]
 C --> D{Exact approval?}
 D -->|No or stale| E[No write]
 D -->|Yes and within budget| F[In-memory mock record]
 A --> G[Audit]
 B --> G
 D --> G
 F --> G
```

From this folder run `npm test` or `node --test runtime.test.ts */agent.test.ts`. From a project folder run `node agent.ts`, review the report, then optionally copy the exact preview SHA-256 into `node agent.ts --approve <hash>`. The second command only records in memory. Each project has its own bilingual input, worked solution, tests, exercise and troubleshooting.

Tại thư mục này chạy `npm test` hoặc `node --test runtime.test.ts */agent.test.ts`. Tại thư mục dự án chạy `node agent.ts`, review report, rồi tùy chọn sao chép SHA-256 xem trước vào `node agent.ts --approve <hash>`. Lệnh thứ hai chỉ ghi bộ nhớ. Mỗi dự án có đầu vào, lời giải, test, bài tập và khắc phục song ngữ.

## Verification / Xác minh

2026-12-21: Node v24.24.0, 46/46 agent tests (40 project + 6 shared runtime), 4/4 existing evaluation tests; all 10 CLI previews and exact in-memory approvals executed. Strict TypeScript noEmit on all agent sources/tests passed with locally available TypeScript and Node declarations. No paid services, model, remote targets, actual issue publication or app/device execution. Hash matching demonstrates exact payload review in this exercise, not identity authentication, durable replay protection or real-world authorization. Cost units are simulated, not currency. Real agents need independent threat assessment, input/output contract validation, persistent audit and authenticated approvals.

2026-12-21: Node v24.24.0, 46/46 test agent (40 project + 6 runtime), 4/4 test đánh giá cũ; đã chạy 10 CLI xem trước và phê duyệt mock đúng hash. Strict TypeScript noEmit tất cả source/test đạt với TypeScript và Node declaration cục bộ. Không dịch vụ trả phí, model, đích ngoài, tạo issue thật hay chạy app/thiết bị. So hash minh họa review đúng payload, không xác thực danh tính, chống replay bền vững hay cấp quyền thật. Đơn vị chi phí giả lập, không phải tiền. Agent thật cần đánh giá đe dọa độc lập, kiểm tra hợp đồng, audit bền vững và phê duyệt xác thực.

## Projects / Dự án

- [Requirements ambiguity agent / Agent phân tích yêu cầu mơ hồ](requirements-agent/README.md) — lesson 804
- [Risk-driven test design agent / Agent thiết kế ca kiểm thử theo rủi ro](test-design-agent/README.md) — lesson 810
- [API automation evidence agent / Agent bằng chứng tự động hóa API](automation-agent/README.md) — lesson 816
- [Failure classification agent / Agent phân loại lỗi](failure-classifier-agent/README.md) — lesson 823
- [Defect triage and evidence agent / Agent phân loại bug và bằng chứng](defect-triage-agent/README.md) — lesson 826
- [Regression impact selection agent / Agent chọn hồi quy theo tác động](regression-selection-agent/README.md) — lesson 838
- [Requirement coverage gap agent / Agent phát hiện khoảng trống bao phủ](coverage-agent/README.md) — lesson 814
- [Performance evidence analysis agent / Agent phân tích bằng chứng hiệu năng](performance-agent/README.md) — lesson 850
- [AI evaluation regression agent / Agent hồi quy đánh giá AI](ai-evaluation-agent/README.md) — lesson 849
- [Release readiness and approval agent / Agent đánh giá sẵn sàng phát hành và phê duyệt](release-readiness-agent/README.md) — lesson 842

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`projects.json`](projects.json) — Configuration / Cấu hình.
- [`runtime.test.ts`](runtime.test.ts) — Test / Kiểm thử.
- [`runtime.ts`](runtime.ts) — Source or reference / Mã hoặc tài liệu.
- [`ai-evaluation-agent/`](ai-evaluation-agent/) — Project files / Tệp liên quan.
- [`automation-agent/`](automation-agent/) — Project files / Tệp liên quan.
- [`coverage-agent/`](coverage-agent/) — Project files / Tệp liên quan.
- [`defect-triage-agent/`](defect-triage-agent/) — Project files / Tệp liên quan.
- [`failure-classifier-agent/`](failure-classifier-agent/) — Project files / Tệp liên quan.
- [`performance-agent/`](performance-agent/) — Project files / Tệp liên quan.
- [`regression-selection-agent/`](regression-selection-agent/) — Project files / Tệp liên quan.
- [`release-readiness-agent/`](release-readiness-agent/) — Project files / Tệp liên quan.
- [`requirements-agent/`](requirements-agent/) — Project files / Tệp liên quan.
- [`test-design-agent/`](test-design-agent/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->
