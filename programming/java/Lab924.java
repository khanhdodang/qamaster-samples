class Lab924 {

    record Outcome(int status, int cents, int orders) {}

    record Case(double quantity, Outcome expected) {}

    static Outcome checkout(double q) {
        if (Double.isFinite(q) && q == Math.rint(q) && q >= 1 && q <= 99) {
            return new Outcome(201, (int) q * 199, 1);
        }
        return new Outcome(422, 0, 0);
    }

    public static void main(String[] args) {
        Outcome rejected = new Outcome(422, 0, 0);
        Case[] cases = {
            new Case(1, new Outcome(201, 199, 1)),
            new Case(2, new Outcome(201, 398, 1)),
            new Case(98, new Outcome(201, 19502, 1)),
            new Case(99, new Outcome(201, 19701, 1)),
            new Case(-1, rejected),
            new Case(0, rejected),
            new Case(100, rejected),
            new Case(1.5, rejected),
            new Case(98.5, rejected),
            new Case(Double.NaN, rejected),
            new Case(Double.POSITIVE_INFINITY, rejected),
            new Case(Double.NEGATIVE_INFINITY, rejected)
        };
        for (Case c : cases) {
            Outcome actual = checkout(c.quantity());
            if (!c.expected().equals(actual)) {
                throw new AssertionError(
                    "quantity=" + c.quantity() + " expected=" + c.expected() + " actual=" + actual
                );
            }
        }
        System.out.println("PASS 924: " + cases.length + " cases");
    }
}
