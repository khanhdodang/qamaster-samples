import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab916 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    record Fixture(List<String> events) implements AutoCloseable {
        public void close() {
            events.add("released");
        }
    }

    public static void main(String[] args) {
        var events = new ArrayList<String>();
        try (var fixture = new Fixture(events)) {
            throw new IllegalStateException("contract mismatch");
        } catch (IllegalStateException e) {
            check(e.getMessage().equals("contract mismatch"), "original error");
        }
        check(events.equals(List.of("released")), "cleanup");
        System.out.println("PASS 916");
    }
}
