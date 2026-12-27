import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab919 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    record Order(String address, String email) {}

    public static void main(String[] args) {
        Predicate<Order> shipping = o -> o.address() != null;
        Predicate<Order> digital = o -> o.email() != null;
        Order order = new Order(null, "x@example.test");
        check(!shipping.test(order), "no address");
        check(digital.test(order), "email");
        System.out.println("PASS 919");
    }
}
