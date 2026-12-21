import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;
import java.math.BigDecimal;

class Lab908 {
  static void check(boolean condition,String message) { if(!condition)throw new AssertionError(message); }
  
  public static void main(String[] args) {
    String changes = "docs/readme.md\napi/cart.json\napi/cart.json\napi/login.json";
    var paths = changes.lines().filter(p -> p.startsWith("api/")).distinct().sorted().toList();
    check(paths.equals(List.of("api/cart.json", "api/login.json")), "changed paths");
    System.out.println("PASS 908");
  }
}
