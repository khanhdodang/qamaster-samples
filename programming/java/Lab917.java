import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab917 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    static boolean active(long expires, LongSupplier now) {
        return now.getAsLong() < expires;
    }

    public static void main(String[] args) {
        check(active(100, () -> 99), "before expiry");
        check(!active(100, () -> 100), "at expiry");
        check(!active(100, () -> 101), "after expiry");
        System.out.println("PASS 917");
    }
}
