#!/bin/bash
# DESIGN.md 格式检查脚本
# 验证 DESIGN.md 符合 9 段式格式

set -e

echo "=== DESIGN.md 格式检查 ==="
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

# 检查函数
check_design_format() {
    local file=$1
    local component=$2

    echo "检查 $component DESIGN.md 格式"

    if [ ! -f "$file" ]; then
        echo -e "${RED}✗${NC} 文件不存在: $file"
        ((FAIL++))
        return
    fi

    # 检查是否包含必要的段落
    local required_sections=(
        "Visual Theme"
        "Color"
        "Typography"
        "Spacing"
        "Layout"
        "Components"
        "Motion"
        "Voice"
        "Anti-patterns"
    )

    local missing_sections=()
    for section in "${required_sections[@]}"; do
        if grep -q "## $section" "$file"; then
            echo -e "  ${GREEN}✓${NC} 找到段落: $section"
        else
            missing_sections+=("$section")
            echo -e "  ${RED}✗${NC} 缺少段落: $section"
        fi
    done

    if [ ${#missing_sections[@]} -eq 0 ]; then
        echo -e "${GREEN}✓${NC} 包含所有 9 个必需段落"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} 缺少 ${#missing_sections[@]} 个段落"
        ((FAIL++))
    fi

    # 检查文件大小
    local line_count=$(wc -l < "$file" | tr -d ' ')
    if [ "$line_count" -gt 50 ]; then
        echo -e "${GREEN}✓${NC} 文件内容充实 ($line_count 行)"
        ((PASS++))
    else
        echo -e "${YELLOW}○${NC} 文件内容较少 ($line_count 行)"
        ((WARN++))
    fi

    # 检查是否包含代码示例
    if grep -q '```' "$file"; then
        echo -e "${GREEN}✓${NC} 包含代码示例"
        ((PASS++))
    else
        echo -e "${YELLOW}○${NC} 未发现代码示例"
        ((WARN++))
    fi

    # 检查是否包含颜色定义
    if grep -qE '(#[0-9A-Fa-f]{6}|rgb\(|hsl\()' "$file"; then
        echo -e "${GREEN}✓${NC} 包含颜色定义"
        ((PASS++))
    else
        echo -e "${YELLOW}○${NC} 未发现颜色定义"
        ((WARN++))
    fi

    echo ""
}

# 执行检查
echo "1. 检查 shadcn Button DESIGN.md"
echo "--------------------------------"
check_design_format \
    "design-systems/shadcn-button/DESIGN.md" \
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
    echo -e "${RED}❌ 存在格式问题${NC}"
    exit 1
else
    echo -e "${GREEN}✅ 格式检查通过${NC}"
    exit 0
fi
