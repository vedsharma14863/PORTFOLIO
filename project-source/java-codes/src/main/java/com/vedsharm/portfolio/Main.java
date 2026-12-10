package com.vedsharm.portfolio;

import java.util.Scanner;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        try (Scanner scanner = new Scanner(System.in)) {
            System.out.println("Calculator: enter two numbers and an operator (+, -, *, /).");
            System.out.print("> ");
            if (!scanner.hasNextDouble()) {
                System.err.println("Expected a number.");
                return;
            }
            double left = scanner.nextDouble();
            if (!scanner.hasNext()) {
                System.err.println("Expected an operator.");
                return;
            }
            String operatorToken = scanner.next();
            if (operatorToken.length() != 1) {
                System.err.println("Expected one operator character.");
                return;
            }
            if (!scanner.hasNextDouble()) {
                System.err.println("Expected a second number.");
                return;
            }
            double right = scanner.nextDouble();
            try {
                System.out.println("Result: " + Calculator.evaluate(left, operatorToken.charAt(0), right));
            } catch (IllegalArgumentException | ArithmeticException error) {
                System.err.println("Calculation failed: " + error.getMessage());
            }
        }
    }
}
