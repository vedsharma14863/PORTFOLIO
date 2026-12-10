package com.vedsharm.portfolio;

import java.util.Arrays;
import java.util.OptionalInt;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        int[] values = {-3, 0, 5, 7, 9, 12, 17};
        System.out.println("Signs:");
        Arrays.stream(values).forEach(value ->
                System.out.printf("%d: %s%n", value, NumberExercises.signOf(value)));
        System.out.println("Odd values: " + Arrays.toString(NumberExercises.oddValues(values)));
        OptionalInt second = NumberExercises.secondLargestDistinct(values);
        System.out.println("Second-largest distinct value: "
                + (second.isPresent() ? second.getAsInt() : "not available"));
    }
}
