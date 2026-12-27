import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab923 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    record Outcome(int status, int orders) {}

    static Outcome checkout(int quantity) {
        return quantity > 0 ? new Outcome(201, 1) : new Outcome(422, 0);
    }

    public static void main(String[] args) {
        check(checkout(1).equals(new Outcome(201, 1)), "accepted");
        check(checkout(0).equals(new Outcome(422, 0)), "rejected");
        System.out.println("PASS 923");
    }
}
