import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab921 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        var request = Map.of(
            "id",
            "req-1",
            "status",
            "401",
            "token",
            "fake-secret",
            "email",
            "private@example.test"
        );
        var evidence = Map.of("id", request.get("id"), "status", request.get("status"));
        check(evidence.equals(Map.of("id", "req-1", "status", "401")), "allowlist");
        check(!evidence.toString().contains("fake-secret"), "redaction");
        System.out.println("PASS 921");
    }
}
