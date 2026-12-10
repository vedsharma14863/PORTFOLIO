cmake_minimum_required(VERSION 3.16)
project(array_exercises LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(array_exercises src/array_exercises.cpp)
target_include_directories(array_exercises PUBLIC include)

add_executable(array_demo src/main.cpp)
target_link_libraries(array_demo PRIVATE array_exercises)

enable_testing()
add_executable(array_tests tests/test_array_exercises.cpp)
target_link_libraries(array_tests PRIVATE array_exercises)
add_test(NAME array_tests COMMAND array_tests)
