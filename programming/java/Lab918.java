import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;
import java.math.BigDecimal;

class Lab918 {
  static void check(boolean condition,String message) { if(!condition)throw new AssertionError(message); }
  interface Client { String status(String id); }
  record Orders(Client client) { boolean paid(String id){return client.status(id).equals("PAID");} }
  public static void main(String[] args) {
    Orders orders = new Orders(id -> id.equals("A") ? "PAID" : "PENDING");
    check(orders.paid("A"),"paid order");
    check(!orders.paid("B"),"pending order");
    System.out.println("PASS 918");
  }
}
