# AI Quality Engineering — 33 offline practical labs

Each folder maps to one distinct canonical lesson. Use Node.js 22+; no npm install, real AI calls, accounts, services, or network. Run an individual lab from its folder using `node --test lab.test.mjs` or all from the repository root:

```sh
node --test ai-quality/labs/*/lab.test.mjs
```

Each lab has two positive/adverse regression checks, a bilingual exercise, solution, expected result and limits. The fixtures are synthetic and deterministic; they teach validation, not prove production AI safety. Một thư mục tương ứng một bài học; 33 lab có bài tập, lời giải, kết quả và giới hạn song ngữ. Không cần mô hình thật hay dịch vụ ngoài. Chạy tất cả bằng lệnh trên hoặc từng lab từ thư mục tương ứng.

| Lecture | Lab / Bài thực hành                                                                                                                 |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 326     | [Semantic answer oracle / Tiêu chí ngữ nghĩa của câu trả lời](./326-semantic-answer-oracle/README.md)                               |
| 327     | [Versioned golden cases / Bộ ca chuẩn có phiên bản](./327-golden-dataset-contract/README.md)                                        |
| 328     | [Claim-to-source groundedness / Độ bám nguồn theo từng khẳng định](./328-claim-grounding/README.md)                                 |
| 329     | [Separate retrieval and answer checks / Tách truy xuất và kiểm tra câu trả lời](./329-retrieval-generation-separation/README.md)    |
| 330     | [Factuality and completeness / Tính đúng và đầy đủ](./330-factual-completeness/README.md)                                           |
| 331     | [Paired cohort fairness review / Rà soát công bằng theo cặp](./331-paired-fairness-review/README.md)                                |
| 332     | [Refusal and safe alternative / Từ chối và phương án an toàn](./332-refusal-safe-alternative/README.md)                             |
| 333     | [Untrusted document policy boundary / Ranh giới chính sách cho tài liệu không tin cậy](./333-untrusted-document-boundary/README.md) |
| 334     | [Multilingual output invariants / Bất biến đa ngôn ngữ](./334-multilingual-invariants/README.md)                                    |
| 335     | [Versioned prompt configuration / So sánh cấu hình prompt có phiên bản](./335-prompt-config-comparison/README.md)                   |
| 336     | [AI draft test-design review / Rà soát thiết kế test do AI đề xuất](./336-test-design-review/README.md)                             |
| 337     | [Evidence-backed structured severity / Mức độ nghiêm trọng có bằng chứng](./337-severity-output-contract/README.md)                 |
| 338     | [Least-privilege tool permissions / Quyền công cụ tối thiểu](./338-tool-permission-audit/README.md)                                 |
| 339     | [Idempotent agent recovery / Phục hồi agent có idempotency](./339-idempotent-draft-recovery/README.md)                              |
| 491     | [Human rubric calibration / Hiệu chỉnh thang chấm](./491-rubric-calibration/README.md)                                              |
| 492     | [Inter-rater agreement and kappa / Đồng thuận người chấm và kappa](./492-inter-rater-kappa/README.md)                               |
| 493     | [Prompt regression harness / Bộ kiểm hồi quy prompt](./493-prompt-regression-gate/README.md)                                        |
| 494     | [Paired model upgrade comparison / So sánh nâng cấp mô hình theo cặp](./494-paired-model-upgrade/README.md)                         |
| 495     | [RAG recall at k / Recall@k trong RAG](./495-recall-at-k/README.md)                                                                 |
| 496     | [Citation correctness by version and claim / Độ đúng trích dẫn theo phiên bản và khẳng định](./496-citation-correctness/README.md)  |
| 497     | [Toxicity and refusal confusion matrix / Ma trận từ chối và an toàn](./497-refusal-confusion-matrix/README.md)                      |
| 498     | [Untrusted input variant envelope / Biến thể dữ liệu không tin cậy](./498-document-injection-envelope/README.md)                    |
| 499     | [Strict tool argument contract / Hợp đồng tham số công cụ nghiêm ngặt](./499-tool-argument-contract/README.md)                      |
| 500     | [Agent loop stop and time budget / Điều kiện dừng và ngân sách vòng agent](./500-loop-stop-budget/README.md)                        |
| 501     | [Checkpointed agent state recovery / Phục hồi trạng thái agent từ checkpoint](./501-checkpoint-state-recovery/README.md)            |
| 502     | [Evaluation dataset leakage guard / Chặn rò rỉ giữa tập dữ liệu đánh giá](./502-split-leakage-guard/README.md)                      |
| 503     | [Latency and token-cost budget / Ngân sách độ trễ và token](./503-latency-token-budget/README.md)                                   |
| 504     | [Audit trail completeness / Độ đầy đủ dấu vết kiểm toán](./504-audit-trail-completeness/README.md)                                  |
| 788     | [Context budget and oversize-line check / Ngân sách context và dòng quá lớn](./788-context-line-budget/README.md)                   |
| 791     | [Privacy redaction of synthetic fields / Che dữ liệu giả theo trường riêng tư](./791-synthetic-field-redaction/README.md)           |
| 796     | [Bounded structured JSON retries / Thử lại JSON có cấu trúc với giới hạn](./796-json-retry-contract/README.md)                      |
| 813     | [Synthetic order dataset schema / Schema dữ liệu đơn giả](./813-synthetic-order-schema/README.md)                                   |
| 821     | [Sanitized diagnostic log evidence / Bằng chứng log chẩn đoán đã che](./821-sanitized-log-evidence/README.md)                       |

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`326-semantic-answer-oracle/`](326-semantic-answer-oracle/) — Project files / Tệp liên quan.
- [`327-golden-dataset-contract/`](327-golden-dataset-contract/) — Project files / Tệp liên quan.
- [`328-claim-grounding/`](328-claim-grounding/) — Project files / Tệp liên quan.
- [`329-retrieval-generation-separation/`](329-retrieval-generation-separation/) — Project files / Tệp liên quan.
- [`330-factual-completeness/`](330-factual-completeness/) — Project files / Tệp liên quan.
- [`331-paired-fairness-review/`](331-paired-fairness-review/) — Project files / Tệp liên quan.
- [`332-refusal-safe-alternative/`](332-refusal-safe-alternative/) — Project files / Tệp liên quan.
- [`333-untrusted-document-boundary/`](333-untrusted-document-boundary/) — Project files / Tệp liên quan.
- [`334-multilingual-invariants/`](334-multilingual-invariants/) — Project files / Tệp liên quan.
- [`335-prompt-config-comparison/`](335-prompt-config-comparison/) — Project files / Tệp liên quan.
- [`336-test-design-review/`](336-test-design-review/) — Project files / Tệp liên quan.
- [`337-severity-output-contract/`](337-severity-output-contract/) — Project files / Tệp liên quan.
- [`338-tool-permission-audit/`](338-tool-permission-audit/) — Project files / Tệp liên quan.
- [`339-idempotent-draft-recovery/`](339-idempotent-draft-recovery/) — Project files / Tệp liên quan.
- [`491-rubric-calibration/`](491-rubric-calibration/) — Project files / Tệp liên quan.
- [`492-inter-rater-kappa/`](492-inter-rater-kappa/) — Project files / Tệp liên quan.
- [`493-prompt-regression-gate/`](493-prompt-regression-gate/) — Project files / Tệp liên quan.
- [`494-paired-model-upgrade/`](494-paired-model-upgrade/) — Project files / Tệp liên quan.
- [`495-recall-at-k/`](495-recall-at-k/) — Project files / Tệp liên quan.
- [`496-citation-correctness/`](496-citation-correctness/) — Project files / Tệp liên quan.
- [`497-refusal-confusion-matrix/`](497-refusal-confusion-matrix/) — Project files / Tệp liên quan.
- [`498-document-injection-envelope/`](498-document-injection-envelope/) — Project files / Tệp liên quan.
- [`499-tool-argument-contract/`](499-tool-argument-contract/) — Project files / Tệp liên quan.
- [`500-loop-stop-budget/`](500-loop-stop-budget/) — Project files / Tệp liên quan.
- [`501-checkpoint-state-recovery/`](501-checkpoint-state-recovery/) — Project files / Tệp liên quan.
- [`502-split-leakage-guard/`](502-split-leakage-guard/) — Project files / Tệp liên quan.
- [`503-latency-token-budget/`](503-latency-token-budget/) — Project files / Tệp liên quan.
- [`504-audit-trail-completeness/`](504-audit-trail-completeness/) — Project files / Tệp liên quan.
- [`788-context-line-budget/`](788-context-line-budget/) — Project files / Tệp liên quan.
- [`791-synthetic-field-redaction/`](791-synthetic-field-redaction/) — Project files / Tệp liên quan.
- [`796-json-retry-contract/`](796-json-retry-contract/) — Project files / Tệp liên quan.
- [`813-synthetic-order-schema/`](813-synthetic-order-schema/) — Project files / Tệp liên quan.
- [`821-sanitized-log-evidence/`](821-sanitized-log-evidence/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->
