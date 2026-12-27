import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab915 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    static boolean probe(int... statuses) {
        for (int i = 0; i < Math.min(3, statuses.length); i++) {
            if (statuses[i] == 200) return true;
            if (statuses[i] != 503) return false;
        }
        return false;
    }

    public static void main(String[] args) {
        check(probe(503, 200), "transient");
        check(!probe(403, 200), "permanent");
        check(!probe(503, 503, 503, 200), "budget");
        System.out.println("PASS 915");
    }
}
