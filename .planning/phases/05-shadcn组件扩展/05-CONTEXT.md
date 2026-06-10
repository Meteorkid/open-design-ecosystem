# Phase 5 Context — shadcn-ui 组件扩展

## Overview

Phase 5 将扩展 shadcn-ui 组件库，添加更多常用组件到 Open Design 生态系统。

## Scope

- 添加 Input 组件（文本输入框）
- 添加 Textarea 组件（多行文本输入）
- 添加 Select 组件（下拉选择器）
- 添加 Checkbox 组件（复选框）
- 添加 Radio 组件（单选按钮）
- 每个组件包含完整的 DESIGN.md、tokens.css、design-tokens.json

## Requirements

| ID | Requirement | Description |
|----|-------------|-------------|
| EXP-01 | Input 组件 | 文本输入框，支持多种状态 |
| EXP-02 | Textarea 组件 | 多行文本输入，支持自适应高度 |
| EXP-03 | Select 组件 | 下拉选择器，支持搜索 |
| EXP-04 | Checkbox 组件 | 复选框，支持 indeterminate 状态 |
| EXP-05 | Radio 组件 | 单选按钮组 |

## Decisions

| Decision | Rationale |
|----------|-----------|
| 每个组件独立目录 | 遵循 Open Design 插件规范 |
| 保持与 Button 一致的命名规范 | 统一风格，便于维护 |
| 支持暗色模式 | 与 Button 组件保持一致 |
| 包含完整状态 | hover, focus, disabled, error |

## Dependencies

- Phase 2 产出的 shadcn Button 插件作为参考
- shadcn-ui 官方文档和源码

## Out of Scope

- 复杂组件（Dialog, Sheet, Tabs 等）
- 动画效果优化
- 性能测试
