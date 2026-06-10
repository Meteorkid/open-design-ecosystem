# Phase 3: 设计工具协作 - Context

**Gathered:** 2026-06-09
**Status:** Ready for planning

<domain>
## Phase Boundary

配置 Penpot MCP 双向工作流，实现设计稿 ↔ 代码的无缝转换。包括 Penpot MCP 服务器配置文档、SVG 导入/导出工作流说明、Claude Code 同时连接两个 MCP 的配置。

</domain>

<decisions>
## Implementation Decisions

### 文档范围
- 仅编写配置文档和工作流说明
- 不修改 Penpot 或 Open Design 核心代码
- 不构建自动化脚本（留到 v2）

### MCP 配置
- 使用标准 mcp.json 格式
- 支持同时连接 Open Design MCP 和 Penpot MCP
- 提供 Claude Code 配置示例

### SVG 工作流
- 说明如何从 Penpot 导出 SVG
- 说明如何将 SVG 导入 Open Design
- 提供最佳实践和注意事项

### Claude's Discretion
- 文档结构参考现有 MCP 配置文档
- 使用清晰的步骤说明
- 包含故障排除指南

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### MCP 配置
- https://modelcontextprotocol.io/ — MCP 协议规范
- https://github.com/penpot/penpot — Penpot 源码
- https://github.com/anthropics/claude-code — Claude Code MCP 配置

### Open Design
- design-systems/README.md — Open Design 设计系统说明
- .planning/ROADMAP.md — 项目路线图

</canonical_refs>

<specifics>
## Specific Ideas

### Penpot MCP 服务器
- Penpot 官方 MCP 服务器：@penpot/mcp-server
- 支持读取设计稿、导出 SVG、同步组件
- 需要 Penpot API Token

### 双 MCP 配置
```json
{
  "mcpServers": {
    "open-design": {
      "command": "open-design-mcp",
      "args": ["serve"]
    },
    "penpot": {
      "command": "npx",
      "args": ["-y", "@penpot/mcp-server"],
      "env": {
        "PENPOT_API_TOKEN": "your-token"
      }
    }
  }
}
```

### SVG 工作流
1. 在 Penpot 中设计组件
2. 导出为 SVG 格式
3. 使用 Open Design MCP 导入
4. 自动生成 DESIGN.md 组件段

</specifics>

<deferred>
## Deferred Ideas

- Penpot 自动同步脚本 → v2
- 实时双向同步 → v2
- 组件库自动更新 → v2

</deferred>

---

*Phase: 03-设计工具协作*
*Context gathered: 2026-06-09*
