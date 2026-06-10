# Phase 2: 组件插件开发 - Context

**Gathered:** 2026-06-09
**Status:** Ready for planning

<domain>
## Phase Boundary

将 shadcn-ui Button 组件转换为 Open Design 插件格式，支持多种变体（default, destructive, outline, secondary, ghost, link），包含组件预览图，遵循 SKILL.md + open-design.json 插件规范。

</domain>

<decisions>
## Implementation Decisions

### 组件范围
- 仅转换 Button 组件（COMP-01）
- 其他 shadcn 组件（Input, Card, Dialog 等）留到 v2

### 插件格式
- 遵循 Open Design 现有 shadcn 设计系统的 manifest.json 格式
- 使用 schemaVersion: "od-design-system-project/v1"
- 包含 DESIGN.md, tokens.css, design-tokens.json, components.html, components.manifest.json

### 变体支持
- 支持 6 种变体：default, destructive, outline, secondary, ghost, link
- 每种变体包含：尺寸（sm, default, lg）、状态（default, hover, active, disabled）

### 预览图
- 为每种变体生成 HTML 预览页面
- 预览页面展示所有尺寸和状态

### Claude's Discretion
- 组件源码从 shadcn-ui GitHub 仓库提取
- 样式使用 CSS 变量（与现有 tokens.css 一致）
- 预览图使用 HTML + inline CSS（无需构建工具）

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Open Design 插件格式
- `design-systems/shadcn/manifest.json` — 插件清单格式参考
- `design-systems/shadcn/DESIGN.md` — 设计文档格式参考
- `design-systems/shadcn/tokens.css` — CSS 变量格式参考
- `design-systems/shadcn/components.manifest.json` — 组件清单格式参考
- `design-systems/shadcn/components.html` — 组件预览格式参考

### shadcn-ui 源码
- https://github.com/shadcn-ui/ui — Button 组件源码
- https://ui.shadcn.com/docs/components/button — Button 文档

</canonical_refs>

<specifics>
## Specific Ideas

### Button 变体
| 变体 | 用途 | 背景色 | 前景色 |
|------|------|--------|--------|
| default | 主要操作 | 黑色 | 白色 |
| destructive | 危险操作 | 红色 | 白色 |
| outline | 次要操作 | 透明 | 黑色 |
| secondary | 辅助操作 | 灰色 | 黑色 |
| ghost | 轻量操作 | 透明 | 黑色 |
| link | 导航链接 | 透明 | 黑色下划线 |

### 尺寸
- sm: height 32px, padding 0 12px
- default: height 40px, padding 0 16px
- lg: height 48px, padding 0 24px

</specifics>

<deferred>
## Deferred Ideas

- 其他 shadcn 组件（Input, Card, Dialog 等）→ v2
- 暗色模式支持 → v2
- 动画/过渡效果 → v2

</deferred>

---

*Phase: 02-组件插件开发*
*Context gathered: 2026-06-09*
