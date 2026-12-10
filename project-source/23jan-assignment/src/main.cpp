#include "exception_examples.hpp"

#include <iostream>

int main() {
  std::cout << catchAndDescribe(false) << '\n';
  std::cout << catchAndDescribe(true) << '\n';
  return 0;
}
