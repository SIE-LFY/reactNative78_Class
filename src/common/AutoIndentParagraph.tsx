import React from 'react';
import { Text, StyleSheet, View } from 'react-native';

const AutoIndentParagraph = ({
    children,
    indentCount = 2, // 默认缩进2个字符
    indentChar = '　', // 默认使用全角空格
    paragraphSpacing = true, // 段落间是否加空行
    style,
    ...props
}:any) => {
    const processText = (text:any) => {
        const indent = indentChar.repeat(indentCount);
        const spacer = paragraphSpacing ? '\n\n' : '\n';

        return text
            .split('\n')
            .map((line: any) => line.trim())
            .filter((line: any) => line)
            .map((line: any) => `${indent}${line}`)
            .join(spacer);
    };

    return (
        <View>
            <Text style={[styles.default, style]} {...props}>
                {typeof children === 'string'
                    ? processText(children.slice(0, 50000))
                    : children}
            </Text>
            <Text style={[styles.default, style]} {...props}>
                {typeof children === 'string'
                    ? processText(children.slice(50001, 100000))
                    : children}
            </Text>
            {children.length > 100000 ? 
                (<Text style={[styles.default, style]} {...props}>
                    {typeof children === 'string'
                        ? processText(children.slice(1000001, 150000))
                        : children}
                </Text>) 
                : 
            null}
        </View>
    );
};

const styles = StyleSheet.create({
    default: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
    },
});

export default AutoIndentParagraph;