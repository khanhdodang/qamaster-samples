# Lesson 856 — RAG golden-set evaluation / Đánh giá RAG bộ dữ liệu vàng

![Separate retrieval, claims and abstention gates](golden-evaluation.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`golden-evaluation.svg`](golden-evaluation.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`rag_eval.py`](rag_eval.py) — Source or reference / Mã hoặc tài liệu.
- [`test_rag_eval.py`](test_rag_eval.py) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Objectives: separate retrieval recall@k, structured answer accuracy, versioned citation support and abstention. Python 3.10+, standard library only. Execute `python rag_eval.py` then `python -m unittest -v test_rag_eval.py`. Expected: 4/4 golden cases pass, recall denominator 2, mean recall 1.0, eight tests pass.

Fixture: fictional BookCart return policy v2 (30 days), stale v1 (14 days), delivery v3 (5 days). Golden cases contain single-document, multi-document, out-of-scope and ambiguous questions; baseline is a deterministic mock, not a real retriever or language model.

- Beginner: evaluate the multi-document case with k=1. Solution: one of two expected versioned refs is retrieved: recall@1 = 0.5, gate fails even if both facts appear in the mock output.
- Intermediate: return 14 days with a current v2 citation. Solution: retrieval passes, answer fails and citation is unsupported. Returning 30 days but citing stale v1 likewise fails; an accurate string is insufficient provenance.
- Advanced: a no-answer case abstains with no claims. Solution: recall is None (not applicable), excluded from the recall mean; abstention and answer checks still apply. A fabricated claim or duplicated claim fails. An empty report is never a release pass.

The evaluator compares exact structured claims to curated expected facts and looks for the cited version among the top-k retrievals. This is not semantic natural-language grounding; a real free-text answer needs reviewed claim extraction and human validation. Use a versioned held-out set separate from prompt tuning. No personal data, paid service or external API. The illustrative all-pass threshold is intentionally strict for four critical synthetic cases, not a universal RAG benchmark.

Troubleshooting: report each stage independently; do not tune the prompt if the relevant doc is missing, and do not call retrieval perfect for abstention cases. If policy version changes, update the corpus and golden facts together with review. Do not replace the golden label with model output.

## Tiếng Việt

Mục tiêu: tách recall@k truy xuất, độ đúng câu trả lời có cấu trúc, căn cứ trích dẫn theo phiên bản và từ chối trả lời. Python 3.10+, chỉ thư viện chuẩn. Chạy `python rag_eval.py` rồi `python -m unittest -v test_rag_eval.py`. Mong đợi 4/4 ca vàng đạt, mẫu số recall 2, recall trung bình 1.0, tám test đạt.

Fixture: chính sách trả hàng BookCart giả lập v2 (30 ngày), v1 cũ (14 ngày), giao hàng v3 (5 ngày). Ca vàng gồm câu hỏi một/nhiều tài liệu, ngoài phạm vi và mơ hồ; baseline là mock xác định, không phải retriever hay mô hình ngôn ngữ thật.

- Cơ bản: đánh giá ca nhiều tài liệu với k=1. Lời giải: lấy được một trong hai tham chiếu phiên bản mong đợi: recall@1 = 0,5, gate thất bại dù mock có cả hai sự kiện.
- Trung cấp: trả 14 ngày với trích dẫn v2 hiện hành. Lời giải: truy xuất đạt, đáp án lỗi và trích dẫn không hỗ trợ. Trả 30 ngày nhưng trích v1 cũ cũng lỗi; chuỗi đúng chưa đủ nguồn gốc.
- Nâng cao: ca không có đáp án từ chối và không đưa claim. Lời giải: recall là None (không áp dụng), loại khỏi trung bình; vẫn kiểm tra từ chối và đáp án. Claim bịa hoặc trùng làm lỗi. Báo cáo rỗng không bao giờ đạt gate.

Evaluator so sánh claim có cấu trúc chính xác với sự kiện vàng đã duyệt và tìm phiên bản trích dẫn trong top-k truy xuất. Đây không phải đánh giá căn cứ ngữ nghĩa ngôn ngữ tự nhiên; đáp án tự do thật cần tách claim và người duyệt. Dùng tập giữ riêng theo phiên bản, tách khỏi tinh chỉnh prompt. Không dữ liệu cá nhân, dịch vụ tính phí hay API ngoài. Ngưỡng tất cả đạt minh họa nghiêm ngặt cho bốn ca critical giả lập, không phải benchmark RAG chung.

Khắc phục: báo từng giai đoạn độc lập; không chỉnh prompt nếu thiếu tài liệu liên quan, không coi ca từ chối có recall hoàn hảo. Nếu đổi chính sách, cập nhật corpus và sự kiện vàng cùng nhau có review. Không thay nhãn vàng bằng đầu ra mô hình.
