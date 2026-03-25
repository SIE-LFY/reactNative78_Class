
---
name: json-deduplication
description: JSON数据去重工具，支持根据不同字段对多个文件夹的JSON文件进行原地去重
modeSlugs:
  - code
---

# JSON数据去重工具

## 功能说明
这个skill用于对指定文件夹下的JSON文件进行去重操作，支持根据不同字段进行去重，并在原文件上直接修改。

## 去重规则
1. **poets文件夹**：根据`name`字段去重
2. **weiJin文件夹**：根据`title`字段去重  
3. **poetryCi文件夹**：根据`title`字段去重

## 使用方法

const fs = require('fs');
const path = require('path');

/**
 * 对JSON文件进行去重
 * @param {string} filePath - JSON文件路径
 * @param {string} keyField - 用于去重的字段名
 */
function deduplicateJson(filePath, keyField) {
    try {
        // 读取JSON文件
        const content = fs.readFileSync(filePath, 'utf-8');
        const data = JSON.parse(content);
        
        // 检查数据格式
        if (!Array.isArray(data)) {
            console.log(`警告: ${filePath} 不是JSON数组格式，跳过`);
            return;
        }
        
        // 记录原始数量
        const originalCount = data.length;
        
        // 去重：使用Map保持第一次出现的顺序
        const seen = new Map();
        const uniqueData = [];
        
        for (const item of data) {
            if (item && typeof item === 'object' && keyField in item) {
                const keyValue = item[keyField];
                if (!seen.has(keyValue)) {
                    seen.set(keyValue, true);
                    uniqueData.push(item);
                }
            } else {
                // 如果数据格式不正确，保留原数据
                console.log(`警告: ${filePath} 中的数据项缺少${keyField}字段或格式错误`);
                return;
            }
        }
        
        // 如果数据有变化，写回文件
        if (uniqueData.length !== originalCount) {
            fs.writeFileSync(filePath, JSON.stringify(uniqueData, null, 2), 'utf-8');
            console.log(`✓ ${filePath}: 从${originalCount}条去重到${uniqueData.length}条`);
        } else {
            console.log(`○ ${filePath}: 无需去重，已是最新状态`);
        }
        
    } catch (error) {
        console.log(`✗ 处理${filePath}时出错: ${error.message}`);
    }
}

/**
 * 处理文件夹下的所有JSON文件
 * @param {string} folderPath - 文件夹路径
 * @param {string} keyField - 用于去重的字段名
 */
function processFolder(folderPath, keyField) {
    if (!fs.existsSync(folderPath)) {
        console.log(`警告: 文件夹 ${folderPath} 不存在`);
        return;
    }
    
    // 获取所有JSON文件
    const files = fs.readdirSync(folderPath)
        .filter(file => file.endsWith('.json'))
        .map(file => path.join(folderPath, file));
    
    if (files.length === 0) {
        console.log(`提示: ${folderPath} 中没有找到JSON文件`);
        return;
    }
    
    console.log(`\n处理 ${folderPath} 文件夹 (根据${keyField}字段去重):`);
    console.log('-'.repeat(50));
    
    files.forEach(file => {
        deduplicateJson(file, keyField);
    });
}

/**
 * 主函数
 */
function main() {
    // 定义配置
    const configs = [
        { folder: 'poets', keyField: 'name' },
        { folder: 'weiJin', keyField: 'title' },
        { folder: 'poetryCi', keyField: 'title' }
    ];
    
    // 处理每个文件夹
    configs.forEach(config => {
        processFolder(config.folder, config.keyField);
    });
    
    console.log('\n' + '='.repeat(50));
    console.log('所有去重操作完成！');
}

// 运行主函数
main();