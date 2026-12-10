#include "exception_examples.hpp"

#include <cassert>

int main() {
  assert(catchAndDescribe(false) == "caught: custom operation failed");
  assert(catchAndDescribe(true) == "rethrown: custom operation failed");
  return 0;
}
