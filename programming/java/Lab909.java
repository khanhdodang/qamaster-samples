import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab909 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        Map<String, Object> good = Map.of("quantity", 2);
        Map<String, Object> bad = Map.of("quantity", "2");
        check(good.get("quantity") instanceof Integer n && n >= 0, "integer quantity");
        check(!(bad.get("quantity") instanceof Integer), "reject text quantity");
        System.out.println("PASS 909");
    }
}
