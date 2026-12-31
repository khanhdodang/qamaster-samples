# Lesson 1049 — REST Assured and JUnit: typed HTTP response contracts

REST Assured và JUnit: hợp đồng phản hồi HTTP theo kiểu

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`pom.xml`](pom.xml)
- [`src/test/java/CatalogContractTest.java`](src/test/java/CatalogContractTest.java)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Full JDK 17+ and Maven 3.9+. Maven downloads pinned REST Assured and JUnit dependencies.

**Run:** `mvn test`

**Expected and verification:** Two exact JUnit tests passed against local HTTP via JDK 21 and JUnit Platform Console: Maven test-compile passed, Surefire artifact resolution blocked; standard mvn test is the learner command.

**Exercise and solution direction:** Change available to 4 in a temporary copy and expect the original assertion to fail; restore 3.

**Troubleshooting:** Assert business fields as well as transport codes. Use ephemeral port and stop the local server after each test.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** JDK đầy đủ 17+ và Maven 3.9+. Maven tải dependency REST Assured và JUnit đã ghim.

**Chạy:** `mvn test`

**Kết quả mong đợi và xác minh:** Hai test JUnit chính xác đạt trên HTTP cục bộ với JDK 21 và JUnit Platform Console: Maven test-compile đạt, resolve artifact Surefire bị chặn; lệnh học viên là mvn test.

**Bài tập và hướng giải:** Đổi available thành 4 tạm trong bản sao, kỳ vọng assertion gốc trượt; khôi phục 3.

**Khắc phục:** Assert trường nghiệp vụ cùng mã vận chuyển. Dùng port tạm và dừng server sau mỗi test.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
