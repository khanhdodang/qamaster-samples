import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;

class Lab911 {

    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        int[] inputs = { 0, 1, 99, 100 };
        boolean[] expected = { false, true, true, false };
        for (int i = 0; i < inputs.length; i++) check(
            (inputs[i] >= 1 && inputs[i] <= 99) == expected[i],
            "quantity " + inputs[i]
        );
        System.out.println("PASS 911");
    }
}
