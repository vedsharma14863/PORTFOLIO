#include "array_exercises.hpp"

#include <algorithm>
#include <functional>
#include <iterator>
#include <map>

std::vector<int> oddValues(const std::vector<int>& values) {
  std::vector<int> result;
  std::copy_if(values.begin(), values.end(), std::back_inserter(result),
               [](int value) { return value % 2 != 0; });
  return result;
}

std::vector<int> signs(const std::vector<int>& values) {
  std::vector<int> result;
  result.reserve(values.size());
  for (int value : values) {
    result.push_back((value > 0) - (value < 0));
  }
  return result;
}

std::optional<int> secondLargestDistinct(const std::vector<int>& values) {
  std::vector<int> sorted(values);
  std::sort(sorted.begin(), sorted.end(), std::greater<int>());
  sorted.erase(std::unique(sorted.begin(), sorted.end()), sorted.end());
  if (sorted.size() < 2) return std::nullopt;
  return sorted[1];
}

std::optional<int> mostFrequentValue(const std::vector<int>& values) {
  if (values.empty()) return std::nullopt;
  std::map<int, std::size_t> counts;
  for (int value : values) ++counts[value];
  int best_value = values.front();
  std::size_t best_count = 0;
  for (const auto& entry : counts) {
    if (entry.second > best_count) {
      best_value = entry.first;
      best_count = entry.second;
    }
  }
  return best_value;
}
