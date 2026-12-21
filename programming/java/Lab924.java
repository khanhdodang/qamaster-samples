import java.util.*;
import java.util.concurrent.*;
import java.util.function.*;
import java.math.BigDecimal;

class Lab924 {
  static void check(boolean condition,String message) { if(!condition)throw new AssertionError(message); }
  record Outcome(int status,int cents,int orders){}
  static Outcome checkout(double q){ return q==Math.rint(q)&&q>=1&&q<=99?new Outcome(201,(int)q*199,1):new Outcome(422,0,0); }
  public static void main(String[] args) {
    int[][] cases={{1,201,199,1},{99,201,19701,1},{0,422,0,0},{100,422,0,0},{2,201,398,1}};
    for (int[] c: cases) check(checkout(c[0]).equals(new Outcome(c[1],c[2],c[3])),"quantity "+c[0]);
    check(checkout(1.5).equals(new Outcome(422,0,0)),"fractional");
    System.out.println("PASS 924");
  }
}
