import React from 'react';
import { Text, StyleSheet } from 'react-native';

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
        <Text style={[styles.default, style]} {...props}>
            {typeof children === 'string'
                ? processText(children)
                : children}
        </Text>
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