import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab913 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        var actual = List.of("B", "A");
        var expected = List.of("A", "B");
        check(actual.stream().sorted().toList().equals(expected), "membership");
        check(actual.equals(List.of("B", "A")), "preserve source");
        check(
            !List.of("A", "A", "B").stream().sorted().toList().equals(expected),
            "duplicate rejection"
        );
        System.out.println("PASS 913");
    }
}
