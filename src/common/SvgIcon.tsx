import React from 'react';
import { SvgXml } from 'react-native-svg';
import svgIcons from '../assets/svgs';

const SvgIcon = ({ name = '', size = 24, color = '#000', ...props }) => {
    const svgXml = svgIcons[name];

    if (!svgXml) {
        console.warn(`SVG icon "${name}" not found`);
        return null;
    }

    // 方案1A：替换所有可能的颜色属性
    let coloredSvg = svgXml;

    // 替换 fill 属性
    coloredSvg = coloredSvg.replace(/fill="[^"]*"/g, `fill="${color}"`);

    // 替换 stroke 属性
    coloredSvg = coloredSvg.replace(/stroke="[^"]*"/g, `stroke="${color}"`);

    // 替换样式中的颜色
    coloredSvg = coloredSvg.replace(/fill:\s*[^;"]+/g, `fill: ${color}`);
    coloredSvg = coloredSvg.replace(/stroke:\s*[^;"]+/g, `stroke: ${color}`);

    // 替换 currentColor
    coloredSvg = coloredSvg.replace(/currentColor/gi, color);

    return (
        <SvgXml
            xml={coloredSvg}
            width={size}
            height={size}
            {...props}
        />
    );
};

export default SvgIcon;