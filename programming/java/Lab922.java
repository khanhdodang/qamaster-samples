import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab922 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        Predicate<String> coupon = value -> !value.strip().isEmpty();
        check(!coupon.test(" "), "space");
        check(!coupon.test(""), "empty");
        check(coupon.test(" SAVE "), "nonempty");
        check(!coupon.test("\t"), "tab");
        System.out.println("PASS 922");
    }
}
