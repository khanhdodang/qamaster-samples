import java.util.HashSet;
import java.util.List;
import java.util.Set;

public final class Receipt {

    public record Item(String id, long quantity, long unit) {}

    public static boolean valid(List<Item> items, long declaredTotal) {
        if (items == null || items.isEmpty() || declaredTotal < 0) return false;
        Set<String> seen = new HashSet<>();
        long total = 0;
        try {
            for (Item item : items) {
                if (
                    item == null ||
                    item.id() == null ||
                    item.id().isBlank() ||
                    !seen.add(item.id()) ||
                    item.quantity() <= 0 ||
                    item.unit() < 0
                ) return false;
                total = Math.addExact(total, Math.multiplyExact(item.quantity(), item.unit()));
            }
        } catch (ArithmeticException overflow) {
            return false;
        }
        return total == declaredTotal;
    }
}
