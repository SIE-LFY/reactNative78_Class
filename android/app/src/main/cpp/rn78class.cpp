#include <jni.h>
#include <string>

// 最简单的 JNI 入口函数
JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void* reserved) {
    return JNI_VERSION_1_6;
}

// 一个简单的测试函数
extern "C" JNIEXPORT jstring JNICALL
Java_com_rn78class_MainActivity_stringFromJNI(JNIEnv* env, jobject /* this */) {
    std::string hello = "Hello from RN78Class C++";
    return env->NewStringUTF(hello.c_str());
}

// React Native 需要的模块初始化（可选）
extern "C" JNIEXPORT void JNICALL
Java_com_facebook_react_ReactPackage_initializeModule(JNIEnv* env, jobject thiz) {
    // 空实现
}
EOF
