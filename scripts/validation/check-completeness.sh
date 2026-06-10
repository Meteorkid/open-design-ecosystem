#!/bin/bash
# 文件完整性检查脚本
# 验证所有必需文件存在

set -e

echo "=== 文件完整性检查 ==="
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
check_file() {
    local file=$1
    local desc=$2
    local required=${3:-true}

    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $desc: $file"
        ((PASS++))
    elif [ "$required" = "true" ]; then
        echo -e "${RED}✗${NC} $desc: $file (必需文件缺失)"
        ((FAIL++))
    else
        echo -e "${YELLOW}○${NC} $desc: $file (可选文件缺失)"
        ((WARN++))
    fi
}

# 检查目录
check_dir() {
    local dir=$1
    local desc=$2

    if [ -d "$dir" ]; then
        echo -e "${GREEN}✓${NC} $desc: $dir"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} $desc: $dir (目录缺失)"
        ((FAIL++))
    fi
}

echo "1. 检查项目根目录文件"
echo "------------------------"
check_file "README.md" "项目 README"
check_file "LICENSE" "许可证文件"
check_file "QUICKSTART.md" "快速开始指南" false
echo ""

echo "2. 检查设计系统目录"
echo "------------------------"
check_dir "design-systems" "设计系统目录"
check_dir "design-systems/shadcn-button" "shadcn Button 插件"
check_dir "design-systems/open-color" "open-color 集成" false
echo ""

echo "3. 检查 shadcn Button 插件文件"
echo "------------------------"
check_file "design-systems/shadcn-button/manifest.json" "插件清单"
check_file "design-systems/shadcn-button/DESIGN.md" "设计文档"
check_file "design-systems/shadcn-button/tokens.css" "CSS Token"
check_file "design-systems/shadcn-button/design-tokens.json" "JSON Token"
check_file "design-systems/shadcn-button/components.html" "组件展示"
check_file "design-systems/shadcn-button/components.manifest.json" "组件清单"
check_file "design-systems/shadcn-button/preview/button.html" "预览页面"
check_file "design-systems/shadcn-button/USAGE.md" "使用文档"
check_file "design-systems/shadcn-button/source/evidence.md" "来源文档" false
echo ""

echo "4. 检查文档目录"
echo "------------------------"
check_dir "docs" "文档目录"
check_dir "docs/penpot-mcp" "Penpot MCP 文档"
check_file "docs/penpot-mcp/README.md" "Penpot MCP 快速开始"
check_file "docs/penpot-mcp/01-penpot-mcp-config.md" "配置文档"
check_file "docs/penpot-mcp/02-svg-workflow.md" "SVG 工作流"
check_file "docs/penpot-mcp/03-claude-code-setup.md" "双 MCP 配置"
check_file "docs/penpot-mcp/05-troubleshooting.md" "故障排除"
check_file "docs/penpot-mcp/examples/penpot-settings.json" "配置示例" false
echo ""

echo "5. 检查规划目录"
echo "------------------------"
check_dir ".planning" "规划目录"
check_file ".planning/STATE.md" "项目状态"
check_file ".planning/ROADMAP.md" "路线图"
check_file ".planning/phases/01-资源收集/01-CONTEXT.md" "Phase 1 上下文"
check_file ".planning/phases/01-资源收集/01-PLAN.md" "Phase 1 计划"
check_file ".planning/phases/02-组件插件开发/02-CONTEXT.md" "Phase 2 上下文"
check_file ".planning/phases/02-组件插件开发/02-PLAN.md" "Phase 2 计划"
check_file ".planning/phases/03-设计工具协作/03-CONTEXT.md" "Phase 3 上下文"
check_file ".planning/phases/03-设计工具协作/03-PLAN.md" "Phase 3 计划"
check_file ".planning/phases/04-集成验证/04-CONTEXT.md" "Phase 4 上下文"
check_file ".planning/phases/04-集成验证/04-PLAN.md" "Phase 4 计划"
echo ""

echo "6. 检查验证脚本"
echo "------------------------"
check_dir "scripts" "脚本目录"
check_dir "scripts/validation" "验证脚本目录"
check_file "scripts/validation/check-completeness.sh" "完整性检查脚本" false
check_file "scripts/validation/check-tokens.sh" "Token 检查脚本" false
check_file "scripts/validation/check-design-format.sh" "格式检查脚本" false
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
    echo -e "${RED}❌ 存在必需文件缺失${NC}"
    exit 1
else
    echo -e "${GREEN}✅ 所有必需文件完整${NC}"
    exit 0
fi
