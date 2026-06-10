---
phase: 3
plan: 01
type: execute
wave: 1
requirements:
  - COLLAB-01
  - COLLAB-02
  - COLLAB-03
---

# Plan: Penpot MCP 双向工作流配置文档

## Objective

编写 Penpot MCP 服务器配置文档、SVG 导入/导出工作流说明、Claude Code 双 MCP 配置指南，实现设计稿 ↔ 代码的无缝转换。

## Tasks

### Task 1: 创建文档目录结构

<read_first>
- design-systems/README.md
- .planning/ROADMAP.md
</read_first>

<action>
在 docs/ 下创建 penpot-integration/ 目录，包含：
- configuration/ — 配置文档
- workflow/ — 工作流说明
- examples/ — 示例代码
</action>

<acceptance_criteria>
- docs/penpot-integration/ 目录存在
- docs/penpot-integration/configuration/ 目录存在
- docs/penpot-integration/workflow/ 目录存在
- docs/penpot-integration/examples/ 目录存在
</acceptance_criteria>

### Task 2: 编写 Penpot MCP 服务器配置文档

<read_first>
- https://modelcontextprotocol.io/
- https://github.com/penpot/penpot
</read_first>

<action>
创建 docs/penpot-integration/configuration/penpot-mcp.md，包含：
- Penpot MCP 服务器介绍
- 安装步骤（npx @penpot/mcp-server）
- 环境变量配置（PENPOT_API_TOKEN）
- mcp.json 配置示例
- 验证步骤
</action>

<acceptance_criteria>
- penpot-mcp.md 包含安装步骤
- penpot-mcp.md 包含 mcp.json 配置示例
- penpot-mcp.md 包含验证步骤
</acceptance_criteria>

### Task 3: 编写 SVG 导入/导出工作流说明

<read_first>
- https://github.com/penpot/penpot
- design-systems/shadcn-button/DESIGN.md
</read_first>

<action>
创建 docs/penpot-integration/workflow/svg-workflow.md，包含：
- 从 Penpot 导出 SVG 的步骤
- SVG 文件格式要求
- 使用 Open Design MCP 导入 SVG
- 自动生成 DESIGN.md 组件段
- 最佳实践和注意事项
</action>

<acceptance_criteria>
- svg-workflow.md 包含导出步骤
- svg-workflow.md 包含导入步骤
- svg-workflow.md 包含最佳实践
</acceptance_criteria>

### Task 4: 编写 Claude Code 双 MCP 配置指南

<read_first>
- https://github.com/anthropics/claude-code
- docs/penpot-integration/configuration/penpot-mcp.md
</read_first>

<action>
创建 docs/penpot-integration/configuration/dual-mcp-setup.md，包含：
- 为什么需要双 MCP（Open Design + Penpot）
- Claude Code settings.json 配置
- mcp.json 完整配置示例
- 环境变量管理
- 故障排除指南
</action>

<acceptance_criteria>
- dual-mcp-setup.md 包含双 MCP 配置
- dual-mcp-setup.md 包含 settings.json 示例
- dual-mcp-setup.md 包含故障排除
</acceptance_criteria>

### Task 5: 创建配置示例文件

<read_first>
- docs/penpot-integration/configuration/penpot-mcp.md
- docs/penpot-integration/configuration/dual-mcp-setup.md
</read_first>

<action>
创建 docs/penpot-integration/examples/ 目录下的示例文件：
- mcp.json.example — 完整 MCP 配置示例
- settings.json.example — Claude Code 配置示例
- .env.example — 环境变量示例
</action>

<acceptance_criteria>
- mcp.json.example 存在且格式正确
- settings.json.example 存在且格式正确
- .env.example 存在且包含所有必要变量
</acceptance_criteria>

### Task 6: 创建快速开始指南

<read_first>
- docs/penpot-integration/configuration/penpot-mcp.md
- docs/penpot-integration/configuration/dual-mcp-setup.md
- docs/penpot-integration/workflow/svg-workflow.md
</read_first>

<action>
创建 docs/penpot-integration/README.md，包含：
- 项目简介
- 快速开始（5 分钟配置）
- 文档导航
- 常见问题
</action>

<acceptance_criteria>
- README.md 包含快速开始步骤
- README.md 包含文档导航
- README.md 包含常见问题
</acceptance_criteria>

### Task 7: 创建故障排除文档

<read_first>
- docs/penpot-integration/configuration/penpot-mcp.md
- docs/penpot-integration/configuration/dual-mcp-setup.md
</read_first>

<action>
创建 docs/penpot-integration/troubleshooting.md，包含：
- 常见错误及解决方案
- MCP 连接问题排查
- SVG 导入失败处理
- 性能优化建议
</action>

<acceptance_criteria>
- troubleshooting.md 包含常见错误
- troubleshooting.md 包含解决方案
- troubleshooting.md 包含排查步骤
</acceptance_criteria>

### Task 8: 更新项目 README

<read_first>
- README.md
- docs/penpot-integration/README.md
</read_first>

<action>
更新根目录 README.md，添加：
- Penpot 集成部分
- 链接到 docs/penpot-integration/
- 快速配置步骤
</action>

<acceptance_criteria>
- README.md 包含 Penpot 集成部分
- README.md 包含文档链接
</acceptance_criteria>

## must_haves

- [ ] Penpot MCP 配置文档完整
- [ ] SVG 工作流说明清晰
- [ ] 双 MCP 配置可行
- [ ] 示例文件可直接使用
- [ ] 故障排除覆盖常见问题

## Verification

1. 检查所有文档是否创建
2. 验证配置示例格式
3. 验证文档链接有效
4. 验证快速开始步骤可执行

## Files Modified

- docs/penpot-integration/ (新建目录)
- docs/penpot-integration/README.md
- docs/penpot-integration/configuration/penpot-mcp.md
- docs/penpot-integration/configuration/dual-mcp-setup.md
- docs/penpot-integration/workflow/svg-workflow.md
- docs/penpot-integration/examples/mcp.json.example
- docs/penpot-integration/examples/settings.json.example
- docs/penpot-integration/examples/.env.example
- docs/penpot-integration/troubleshooting.md
- README.md (更新)
