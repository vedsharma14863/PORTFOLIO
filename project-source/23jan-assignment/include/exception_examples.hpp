#pragma once

#include <stdexcept>
#include <string>

class CustomError final : public std::runtime_error {
 public:
  explicit CustomError(const std::string& message);
};

std::string catchAndDescribe(bool rethrow_error);
