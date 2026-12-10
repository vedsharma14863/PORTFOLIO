#include "exception_examples.hpp"

CustomError::CustomError(const std::string& message) : std::runtime_error(message) {}

std::string catchAndDescribe(bool rethrow_error) {
  try {
    throw CustomError("custom operation failed");
  } catch (const CustomError&) {
    if (rethrow_error) {
      try {
        throw;
      } catch (const std::exception& error) {
        return std::string("rethrown: ") + error.what();
      }
    }
    return "caught: custom operation failed";
  }
}
