import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab910 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    sealed interface Result permits Success, Failure {}

    record Success(String id) implements Result {}

    record Failure(String code) implements Result {}

    static String label(Result r) {
        return switch (r) {
            case Success s -> s.id();
            case Failure f -> f.code();
        };
    }

    public static void main(String[] args) {
        Result success = new Success("order-1");
        Result failure = new Failure("INVALID_CART");
        check(label(success).equals("order-1"), "success");
        check(label(failure).equals("INVALID_CART"), "failure");
        System.out.println("PASS 910");
    }
}
