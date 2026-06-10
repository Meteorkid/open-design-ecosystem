# Roadmap — Open Design 生态集成

## Overview

**6 phases** | **25 requirements mapped** | All requirements covered ✓

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | 颜色令牌集成 | 将 open-color 转为 DESIGN.md | COLOR-01~04 | 190 色可用 ✓ |
| 2 | 组件插件开发 | shadcn-ui 转为 Open Design 插件 | COMP-01~04 | 插件可加载 ✓ |
| 3 | 设计工具协作 | Penpot MCP 双向工作流 | COLLAB-01~03 | 工作流可执行 ✓ |
| 4 | 集成验证 | 端到端测试与文档 | VAL-01~02 | 全部通过 ✓ |
| 5 | shadcn-ui 组件扩展 | 添加更多常用组件 | EXP-01~05 | 5 个新组件 |
| 6 | Penpot 双向同步 | 实现真正的同步功能 | SYNC-01~05 | 同步脚本可用 |

---

## Phase Details

### Phase 1: 颜色令牌集成
**Goal:** 将 open-color 190 色转换为 Open Design 的 DESIGN.md 颜色段格式，立即可用

**Mode:** mvp

**Success Criteria:**
1. open-color 的 19 个色相全部转换
2. 每个色相包含 10 个色阶（0-9）
3. 输出文件符合 DESIGN.md 9 段式 schema
4. 文件可直接放入 Open Design 品牌目录使用

**Requirements:** COLOR-01, COLOR-02, COLOR-03, COLOR-04

**Plan:**
1. 获取 open-color 的颜色数据
2. 解析 19 色相 × 10 色阶结构
3. 转换为 DESIGN.md 颜色段格式
4. 生成完整 DESIGN.md 文件
5. 测试加载

---

### Phase 2: 组件插件开发
**Goal:** 将 shadcn-ui Button 组件转换为 Open Design 插件格式

**Mode:** mvp

**Success Criteria:**
1. 创建插件目录结构（manifest.json + DESIGN.md）
2. 支持 Button 组件的 6 种变体
3. 包含组件预览图
4. 插件可被 Open Design 识别

**Requirements:** COMP-01, COMP-02, COMP-03, COMP-04

**Plan:**
1. [02-PLAN] shadcn-ui Button 组件插件 — Wave 1
   - Task 1: 创建目录结构
   - Task 2: 创建 manifest.json
   - Task 3: 创建 DESIGN.md
   - Task 4: 创建 tokens.css
   - Task 5: 创建 design-tokens.json
   - Task 6: 创建 components.html
   - Task 7: 创建 components.manifest.json
   - Task 8: 创建预览页面
   - Task 9: 创建 USAGE.md
   - Task 10: 创建 source 文件

---

### Phase 3: 设计工具协作
**Goal:** 配置 Penpot MCP 双向工作流，实现设计稿 ↔ 代码的无缝转换

**Mode:** mvp

**Success Criteria:**
1. Penpot MCP 服务器配置文档完成
2. SVG 导入/导出工作流说明清晰
3. Claude Code 同时连接两个 MCP 的配置可行

**Requirements:** COLLAB-01, COLLAB-02, COLLAB-03

**Plan:**
1. [03-PLAN] Penpot MCP 双向工作流配置文档 — Wave 1
   - Task 1: 创建文档目录结构
   - Task 2: 编写 Penpot MCP 服务器配置文档
   - Task 3: 编写 SVG 导入/导出工作流说明
   - Task 4: 编写 Claude Code 双 MCP 配置指南
   - Task 5: 创建配置示例文件
   - Task 6: 创建快速开始指南
   - Task 7: 创建故障排除文档
   - Task 8: 更新项目 README

---

### Phase 4: 集成验证
**Goal:** 端到端测试所有集成，编写完整文档

**Mode:** mvp

**Success Criteria:**
1. open-color DESIGN.md 可被 Open Design 加载
2. shadcn 插件可被 Open Design 识别
3. Penpot ↔ Open Design 工作流可执行
4. 文档完整清晰

**Requirements:** VAL-01, VAL-02

**Plan:**
1. [04-PLAN] 集成验证 — Wave 1
   - Task 1: 创建验证脚本目录
   - Task 2: 编写文件完整性检查脚本
   - Task 3: 编写 token 一致性检查脚本
   - Task 4: 编写 DESIGN.md 格式检查脚本
   - Task 5: 创建验证报告模板
   - Task 6: 执行验证并生成报告
   - Task 7: 更新项目 README 添加验证说明
   - Task 8: 创建项目总结文档

---

### Phase 5: shadcn-ui 组件扩展
**Goal:** 扩展 shadcn-ui 组件库，添加更多常用组件

**Mode:** mvp

**Success Criteria:**
1. 添加 Input, Textarea, Select, Checkbox, Radio 5 个组件
2. 每个组件包含完整的插件文件
3. 保持与 Button 组件一致的风格
4. 支持暗色模式

**Requirements:** EXP-01, EXP-02, EXP-03, EXP-04, EXP-05

**Plan:**
1. [05-PLAN] shadcn-ui 组件扩展 — Wave 1-6
   - Wave 1: Input 组件（6 tasks）
   - Wave 2: Textarea 组件（1 task）
   - Wave 3: Select 组件（1 task）
   - Wave 4: Checkbox 组件（1 task）
   - Wave 5: Radio 组件（1 task）
   - Wave 6: 验证和文档（2 tasks）

---

### Phase 6: Penpot 双向同步功能
**Goal:** 实现真正的 Penpot 双向同步功能

**Mode:** mvp

**Success Criteria:**
1. 创建同步脚本目录和配置
2. 实现 SVG 导入/导出功能
3. 实现同步状态管理
4. 实现冲突检测和解决
5. 支持自动同步

**Requirements:** SYNC-01, SYNC-02, SYNC-03, SYNC-04, SYNC-05

**Plan:**
1. [06-PLAN] Penpot 双向同步功能 — Wave 1-4
   - Wave 1: 基础同步脚本（4 tasks）
   - Wave 2: 状态管理（3 tasks）
   - Wave 3: 自动同步（3 tasks）
   - Wave 4: 文档和配置（3 tasks）

---

## Phase Dependencies

```
Phase 1 (颜色) ──┐
                  ├──→ Phase 4 (验证) ──┐
Phase 2 (组件) ──┤                      ├──→ Phase 5 (扩展) + Phase 6 (同步)
                  │                      │
Phase 3 (协作) ──┘                      ┘
```

Phase 1-3 可并行执行，Phase 4 依赖前三者完成，Phase 5-6 可并行执行。
