cmake_minimum_required(VERSION 3.18.1)
project("rn78class")

# 设置 C++ 标准
set(CMAKE_CXX_STANDARD 11)  # 使用 C++11 而不是 17，兼容性更好
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 添加源文件
add_library(
    rn78class
    SHARED
    rn78class.cpp
)

# 查找 log 库
find_library(
    log-lib
    log
)

# 链接库
target_link_libraries(
    rn78class
    ${log-lib}
    android
)