import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab920 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        var prices = List.of(
            new BigDecimal("1.99").multiply(BigDecimal.valueOf(2)),
            new BigDecimal("2.50")
        );
        var total = prices.stream().reduce(BigDecimal.ZERO, BigDecimal::add);
        check(total.compareTo(new BigDecimal("6.48")) == 0, "subtotal");
        System.out.println("PASS 920");
    }
}
