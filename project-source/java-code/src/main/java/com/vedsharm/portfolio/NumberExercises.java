package com.vedsharm.portfolio;

import java.util.Arrays;
import java.util.OptionalInt;

public final class NumberExercises {
    private NumberExercises() {}

    public static String signOf(int value) {
        if (value > 0) return "positive";
        if (value < 0) return "negative";
        return "zero";
    }

    public static int[] oddValues(int[] values) {
        return Arrays.stream(values).filter(value -> value % 2 != 0).toArray();
    }

    public static OptionalInt secondLargestDistinct(int[] values) {
        return Arrays.stream(values)
                .distinct()
                .boxed()
                .sorted((left, right) -> Integer.compare(right, left))
                .skip(1)
                .mapToInt(Integer::intValue)
                .findFirst();
    }
}
