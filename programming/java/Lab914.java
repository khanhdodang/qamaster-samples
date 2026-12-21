import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;
import java.math.BigDecimal;

class Lab914 {
  static void check(boolean condition,String message) { if(!condition)throw new AssertionError(message); }
  
  public static void main(String[] args) {
    var events = new java.util.concurrent.CopyOnWriteArrayList<String>();
    CompletableFuture.runAsync(()->events.add("created")).join();
    events.add("checked");
    check(events.equals(List.of("created","checked")),"event order");
    System.out.println("PASS 914");
  }
}
