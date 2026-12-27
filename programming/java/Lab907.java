import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab907 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        int expected = args.length == 0 ? 200 : Integer.parseInt(args[0]);
        check(expected >= 100 && expected <= 599, "status range");
        check(expected == 200, "smoke status");
        System.out.println("PASS 907");
    }
}
