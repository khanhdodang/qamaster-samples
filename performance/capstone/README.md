# Performance capstone / Dự án tổng kết hiệu năng

A **synthetic**, loopback-only e-commerce fixture. Each iteration is one transaction (one request), not a chained journey. No payment provider, real data or external hostname is used.

## Laptop variant / Bản máy tính cá nhân

Node 22+: start `node server.mjs` in this folder; in a second terminal run `node --test model.test.mjs`, then `node smoke.mjs > laptop-result.json`. Stop the server afterward. Five users × twenty iterations, short pauses; this can prove the fixture and assertions, not capacity. Run `node simulate.mjs > simulated-result.json` without the server to get an explicitly simulated failed search gate.

Chạy `node server.mjs`, sau đó `node --test model.test.mjs` và `node smoke.mjs > laptop-result.json` ở terminal khác. Dừng server sau khi chạy. Năm người dùng × hai mươi vòng lặp; không chứng minh công suất. `node simulate.mjs > simulated-result.json` tạo dữ liệu giả lập có ngưỡng tìm kiếm không đạt, không cần server.

## 1,000 concurrent users — planning / Kế hoạch 1.000 người dùng đồng thời

- Transaction shares: browse 40% (500ms), search 25% (800ms), detail 15% (500ms), cart 10% (700ms), checkout 7% (1500ms), payment 3% (2000ms). Error rate <=1% per transaction. For 1000 users, mean response 0.5s and think time 3s imply about 285.7 transactions/s in a closed model; it is not a measured rate.
- Obtain written authorization for an isolated synthetic environment and establish stop rules, generator limits, target ownership and monitoring. Never substitute a public URL or real payment endpoint.
- Start at 1, then 5, then 25 users; increase only with authorization and monitored generator CPU, memory and dropped iterations. Demonstrate sustained 1000-user capacity on a separate approved generator with ≥30% CPU and ≥25% memory headroom; document run ID and zero dropped iterations. If unavailable, stop at laptop smoke or simulation.
- Run one tool at a time, ramp over 5 minutes, hold for 20 minutes, ramp down; collect per-transaction latency and errors, throughput, generator utilization, target CPU, memory, DB pool, log and trace windows. Keep raw reports. Use the existing JMeter, k6 and Locust starter files in ../labs as tool-specific starting points; extend to all six transactions and verify one user first. A complete 1000-user tool workload has not been executed.
- Report actual counts, thresholds, measurement window, limitations, and go/no-go. A 1250ms search P95 vs 800ms fails; CPU 92% would be only a hypothesis. Separate synthetic and measured datasets.

- Tỷ lệ giao dịch: duyệt 40%, tìm kiếm 25%, chi tiết 15%, giỏ 10%, thanh toán 7%, trả tiền giả lập 3%; ngưỡng P95 lần lượt 500/800/500/700/1500/2000ms, lỗi <=1% mỗi giao dịch. Với 1000 người dùng, phản hồi 0,5 giây và nghỉ 3 giây, ước tính 285,7 giao dịch/giây (không phải đo thực tế).
- Xin phép bằng văn bản cho môi trường giả lập cô lập; đặt quy tắc dừng. Không dùng URL công khai hoặc cổng thanh toán thật. Tăng dần 1, 5, 25 người dùng; chỉ tăng tiếp nếu được phép. Xác minh máy sinh tải duy trì 1000 người dùng, CPU <=70%, bộ nhớ <=75%, không bỏ vòng lặp; lưu mã lần chạy. Nếu thiếu bằng chứng, chỉ chạy laptop hoặc mô phỏng.
- Chạy mỗi công cụ riêng, tăng 5 phút, giữ 20 phút, giảm tải; thu độ trễ, lỗi, thông lượng, CPU, bộ nhớ, pool, log và trace. Mở rộng mẫu JMeter/k6/Locust ở ../labs cho sáu giao dịch; xác minh một người dùng trước. Chưa chạy workload 1000 người dùng.
- Báo cáo số đo thật, ngưỡng, cửa sổ đo, giới hạn và quyết định phát hành. P95 tìm kiếm 1250ms vượt 800ms; CPU 92% chỉ là giả thuyết. Tách dữ liệu giả lập và đo được.

The app cannot execute desktop load tools. / Ứng dụng không chạy công cụ tải desktop.

## Three workload files / Ba tệp workload

After starting the local fixture, run `node launch.mjs k6 laptop`, `node launch.mjs jmeter laptop`, or `node launch.mjs locust laptop` separately. Install the corresponding tool first. Each uses six weighted transaction choices and a 3-second pause. For the full authorized mode supply a genuine generator evidence JSON file (fields: authorized, target, sustainedUsers, cpuPercent, memoryPercent, droppedIterations, runId), then use `node launch.mjs k6 full generator-evidence.json` (or the other tool). Never make up evidence. JMeter uses a standard thread group with scheduled ramp and stop, not a gradual cooldown; use an approved ramp-down thread group if needed. Inspect JMeter JTL and Locust CSV by transaction against workload.json; tool exit alone does not prove latency gates. Short random runs may omit rare transactions, which makes that transaction inconclusive. No tool runtime has been verified in this environment.

Sau khi chạy fixture, chạy riêng từng lệnh `node launch.mjs k6 laptop`, `node launch.mjs jmeter laptop` hoặc `node launch.mjs locust laptop`. Cài công cụ trước. Mỗi tệp dùng sáu giao dịch theo trọng số và nghỉ 3 giây. Chế độ full yêu cầu JSON bằng chứng máy sinh tải thật (authorized, target, sustainedUsers, cpuPercent, memoryPercent, droppedIterations, runId). Không bịa bằng chứng. JMeter dùng thread group chuẩn với tăng tải và dừng theo lịch, chưa giảm tải dần. Kiểm tra JTL/CSV từng giao dịch theo workload.json; mã thoát không chứng minh ngưỡng độ trễ. Nếu thiếu giao dịch hiếm thì chưa kết luận được. Chưa xác minh chạy ba công cụ tại môi trường này.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`capstone.jmx`](capstone.jmx) — Fixture or asset / Fixture hoặc tài nguyên.
- [`capstone.k6.js`](capstone.k6.js) — Source or reference / Mã hoặc tài liệu.
- [`launch.mjs`](launch.mjs) — Source or reference / Mã hoặc tài liệu.
- [`locustfile.py`](locustfile.py) — Source or reference / Mã hoặc tài liệu.
- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
- [`server.mjs`](server.mjs) — Source or reference / Mã hoặc tài liệu.
- [`simulate.mjs`](simulate.mjs) — Source or reference / Mã hoặc tài liệu.
- [`smoke.mjs`](smoke.mjs) — Source or reference / Mã hoặc tài liệu.
- [`workload.json`](workload.json) — Configuration / Cấu hình.
<!-- sample-project-files:end -->
