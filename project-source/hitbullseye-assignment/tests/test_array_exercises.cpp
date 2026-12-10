#include "array_exercises.hpp"

#include <cassert>
#include <vector>

int main() {
  assert((oddValues({1, 2, 3, 4}) == std::vector<int>{1, 3}));
  assert((signs({-2, 0, 8}) == std::vector<int>{-1, 0, 1}));
  assert(secondLargestDistinct({7, 7, 4, 2}) == 4);
  assert(!secondLargestDistinct({5, 5}));
  assert(mostFrequentValue({3, 1, 3, 1, 3}) == 3);
  assert(!mostFrequentValue({}));
  return 0;
}
