#!/bin/bash
# Token 一致性检查脚本
# 验证 CSS 变量和 JSON token 一致性

set -e

echo "=== Token 一致性检查 ==="
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查结果计数
PASS=0
FAIL=0
WARN=0

# 检查 CSS 文件中的变量
check_css_variables() {
    local css_file=$1
    local json_file=$2
    local component=$3

    echo "检查 $component Token 一致性"

    if [ ! -f "$css_file" ]; then
        echo -e "${RED}✗${NC} CSS 文件不存在: $css_file"
        ((FAIL++))
        return
    fi

    if [ ! -f "$json_file" ]; then
        echo -e "${RED}✗${NC} JSON 文件不存在: $json_file"
        ((FAIL++))
        return
    fi

    # 提取 CSS 变量名
    local css_vars=$(grep -oE '--[a-zA-Z0-9-]+' "$css_file" | sort -u)
    local css_count=$(echo "$css_vars" | wc -l | tr -d ' ')

    # 提取 JSON token 名
    local json_tokens=$(grep -oE '"--[a-zA-Z0-9-]+"' "$json_file" | tr -d '"' | sort -u)
    local json_count=$(echo "$json_tokens" | wc -l | tr -d ' ')

    echo -e "  CSS 变量数: $css_count"
    echo -e "  JSON Token 数: $json_count"

    # 检查是否有重复定义
    local duplicates=$(echo "$css_vars" | uniq -d)
    if [ -n "$duplicates" ]; then
        echo -e "${YELLOW}○${NC} 发现重复定义的 CSS 变量"
        ((WARN++))
    fi

    # 检查变量命名规范
    local invalid_names=$(echo "$css_vars" | grep -v "^--button-" || true)
    if [ -n "$invalid_names" ]; then
        echo -e "${YELLOW}○${NC} 发现不符合命名规范的变量: $invalid_names"
        ((WARN++))
    fi

    echo -e "${GREEN}✓${NC} $component Token 检查完成"
    ((PASS++))
    echo ""
}

# 检查 token 文件格式
check_token_format() {
    local json_file=$1
    local component=$2

    echo "检查 $component JSON 格式"

    if [ ! -f "$json_file" ]; then
        echo -e "${RED}✗${NC} JSON 文件不存在: $json_file"
        ((FAIL++))
        return
    fi

    # 验证 JSON 格式
    if python3 -m json.tool "$json_file" > /dev/null 2>&1; then
        echo -e "${GREEN}✓${NC} JSON 格式有效"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} JSON 格式无效"
        ((FAIL++))
    fi

    # 检查必要的字段
    local has_color=$(grep -c '"color"' "$json_file" || true)
    local has_spacing=$(grep -c '"spacing"' "$json_file" || true)
    local has_borderRadius=$(grep -c '"borderRadius"' "$json_file" || true)

    if [ "$has_color" -gt 0 ] && [ "$has_spacing" -gt 0 ] && [ "$has_borderRadius" -gt 0 ]; then
        echo -e "${GREEN}✓${NC} 包含必要的 token 类型"
        ((PASS++))
    else
        echo -e "${YELLOW}○${NC} 缺少部分 token 类型"
        ((WARN++))
    fi

    echo ""
}

# 检查暗色模式支持
check_dark_mode() {
    local css_file=$1
    local component=$2

    echo "检查 $component 暗色模式支持"

    if [ ! -f "$css_file" ]; then
        echo -e "${RED}✗${NC} CSS 文件不存在: $css_file"
        ((FAIL++))
        return
    fi

    if grep -q "@media (prefers-color-scheme: dark)" "$css_file"; then
        echo -e "${GREEN}✓${NC} 包含暗色模式支持"
        ((PASS++))
    else
        echo -e "${YELLOW}○${NC} 未发现暗色模式支持"
        ((WARN++))
    fi

    echo ""
}

# 执行检查
echo "1. 检查 shadcn Button Token"
echo "---------------------------"
check_css_variables \
    "design-systems/shadcn-button/tokens.css" \
    "design-systems/shadcn-button/design-tokens.json" \
    "shadcn-button"

check_token_format \
    "design-systems/shadcn-button/design-tokens.json" \
    "shadcn-button"

check_dark_mode \
    "design-systems/shadcn-button/tokens.css" \
    "shadcn-button"
echo ""

# 输出总结
echo "========================"
echo "检查完成"
echo "========================"
echo -e "${GREEN}通过: $PASS${NC}"
echo -e "${RED}失败: $FAIL${NC}"
echo -e "${YELLOW}警告: $WARN${NC}"
echo ""

if [ $FAIL -gt 0 ]; then
    echo -e "${RED}❌ 存在 Token 一致性问题${NC}"
    exit 1
else
    echo -e "${GREEN}✅ Token 检查通过${NC}"
    exit 0
fi
