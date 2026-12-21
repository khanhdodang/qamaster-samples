import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;
import java.math.BigDecimal;

class Lab912 {
  static void check(boolean condition,String message) { if(!condition)throw new AssertionError(message); }
  static class Cart { final Map<String,Integer> item = new HashMap<>(Map.of("quantity",1)); }
  public static void main(String[] args) {
    Cart a=new Cart(); Cart b=new Cart(); a.item.put("quantity",5);
    check(b.item.get("quantity")==1,"fixture isolation");
    System.out.println("PASS 912");
  }
}
