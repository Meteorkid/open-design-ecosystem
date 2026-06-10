# Open Design 生态集成项目

## What This Is

将三个优质开源项目（Penpot、shadcn-ui、open-color）与 Open Design 进行深度集成，构建完整的设计-开发工作流生态。

## Why This Matters

Open Design 已有 261 个插件、150+ 品牌设计系统、MCP 服务器支持 21+ AI 编码代理，但缺少：
- **颜色系统标准化**：open-color 提供 190 色（19 色相 × 10 色阶），可作为 DESIGN.md 颜色令牌
- **组件库参考**：shadcn-ui 的组件模式可指导 Open Design 插件开发
- **设计工具协作**：Penpot 的 MCP 服务器支持双向工作流，SVG 互操作

## Core Value

**颜色令牌集成** — 将 open-color 转换为 Open Design 的 DESIGN.md 格式，立即可用

## Context

### Current State
- Open Design: Next.js 16 + Electron 应用，支持 5 种 artifact 类型
- MCP 服务器已配置并运行（端口 7456）
- 已有 261 个官方插件和 150+ 品牌设计系统

### Key Players
| Project | Role | Integration Point |
|---------|------|-------------------|
| Open Design | 主平台 | DESIGN.md schema、插件系统、MCP |
| Penpot | 设计工具 | MCP 双向工作流、SVG 导出 |
| shadcn-ui | 组件库 | 插件模板参考、Atoms 类插件 |
| open-color | 颜色库 | DESIGN.md 颜色段、Design Tokens |

### Constraints
- 遵循 Open Design 现有插件架构（SKILL.md + open-design.json）
- 遵循 DESIGN.md 9 段式 schema
- 保持本地优先（local-first）原则

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] open-color → DESIGN.md 颜色令牌转换
- [ ] shadcn-ui → Open Design 插件模板
- [ ] Penpot MCP 双向同步工作流
- [ ] 集成测试与文档

### Out of Scope

- 修改 Open Design 核心代码 — 只通过插件/MCP 扩展
- 修改 Penpot/shadcn-ui/open-color 源码 — 只使用其输出

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| 优先集成 open-color | 最快出成果，1小时可完成 | — Pending |
| 使用 DESIGN.md 格式 | Open Design 原生支持 | — Pending |
| 插件而非 fork | 遵循 Open Design 架构 | — Pending |

---

*Last updated: 2026-06-08 after initialization*
