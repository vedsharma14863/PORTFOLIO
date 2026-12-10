#include "array_exercises.hpp"

#include <iostream>
#include <vector>

int main() {
  const std::vector<int> values{-1, 2, 4, 6, 0, -1, 2, 2};
  const auto odds = oddValues(values);
  const auto second = secondLargestDistinct(values);
  const auto frequent = mostFrequentValue(values);

  std::cout << "Odd values:";
  for (int value : odds) std::cout << ' ' << value;
  std::cout << "\nSecond-largest distinct: ";
  if (second) std::cout << *second;
  else std::cout << "not available";
  std::cout << "\nMost frequent: ";
  if (frequent) std::cout << *frequent;
  else std::cout << "not available";
  std::cout << '\n';
  return 0;
}
