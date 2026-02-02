if(NOT TARGET hermes-engine::libhermes)
add_library(hermes-engine::libhermes SHARED IMPORTED)
set_target_properties(hermes-engine::libhermes PROPERTIES
    IMPORTED_LOCATION "/Users/liufuyou/.gradle/caches/8.12/transforms/b137bffe05fa49a47f82ec7ee55bed7a/transformed/jetified-hermes-android-0.78.0-release/prefab/modules/libhermes/libs/android.armeabi-v7a/libhermes.so"
    INTERFACE_INCLUDE_DIRECTORIES "/Users/liufuyou/.gradle/caches/8.12/transforms/b137bffe05fa49a47f82ec7ee55bed7a/transformed/jetified-hermes-android-0.78.0-release/prefab/modules/libhermes/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

