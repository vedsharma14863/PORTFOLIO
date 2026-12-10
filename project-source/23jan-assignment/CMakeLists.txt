cmake_minimum_required(VERSION 3.16)
project(exception_examples LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(exception_examples src/exception_examples.cpp)
target_include_directories(exception_examples PUBLIC include)

add_executable(exception_demo src/main.cpp)
target_link_libraries(exception_demo PRIVATE exception_examples)

enable_testing()
add_executable(exception_tests tests/test_exception_examples.cpp)
target_link_libraries(exception_tests PRIVATE exception_examples)
add_test(NAME exception_tests COMMAND exception_tests)
