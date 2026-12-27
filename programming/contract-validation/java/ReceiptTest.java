import java.util.List;

public final class ReceiptTest {

    private static void check(boolean actual, boolean expected, String name) {
        if (actual != expected) throw new AssertionError(name);
        System.out.println("PASS: " + name);
    }

    public static void main(String[] args) {
        var a = new Receipt.Item("a", 2, 150);
        var b = new Receipt.Item("b", 1, 75);
        check(Receipt.valid(List.of(a, b), 375), true, "exact total");
        check(Receipt.valid(List.of(a, b), 376), false, "overcharge");
        check(Receipt.valid(List.of(a, a), 600), false, "duplicate ID");
        check(Receipt.valid(List.of(new Receipt.Item("a", 0, 150)), 0), false, "zero quantity");
        check(Receipt.valid(List.of(new Receipt.Item("a", 1, -1)), 0), false, "negative unit");
        check(
            Receipt.valid(List.of(new Receipt.Item("a", Long.MAX_VALUE, 2)), 0),
            false,
            "overflow"
        );
    }
}
