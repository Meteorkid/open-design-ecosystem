# Requirements — Open Design 生态集成

## v1 Requirements

### 颜色系统集成

- [ ] **COLOR-01**: open-color 190 色转换为 DESIGN.md 颜色段格式
- [ ] **COLOR-02**: 支持按色相（gray, red, pink 等）分组
- [ ] **COLOR-03**: 每个色相包含 10 个色阶（0-9）
- [ ] **COLOR-04**: 输出文件可直接放入 Open Design 品牌目录

### 组件库集成

- [ ] **COMP-01**: shadcn-ui Button 组件转换为 Open Design 插件
- [ ] **COMP-02**: 遵循 SKILL.md + open-design.json 插件格式
- [ ] **COMP-03**: 支持 default, destructive, outline 等变体
- [ ] **COMP-04**: 包含组件预览图

### 设计工具协作

- [ ] **COLLAB-01**: Penpot MCP 服务器配置文档
- [ ] **COLLAB-02**: SVG 导入/导出工作流说明
- [ ] **COLLAB-03**: Claude Code 同时连接两个 MCP 的配置

### 集成测试

- [ ] **TEST-01**: open-color DESIGN.md 可被 Open Design 加载
- [ ] **TEST-02**: shadcn 插件可被 Open Design 识别
- [ ] **TEST-03**: Penpot ↔ Open Design 工作流可执行

## v2 Requirements

- [ ] 更多 shadcn 组件转换（Input, Card, Dialog 等）
- [ ] open-color 主题变体（暗色模式）
- [ ] Penpot 自动同步脚本

## Out of Scope

- 修改 Open Design 核心代码
- 修改 Penpot/shadcn-ui/open-color 源码
- 构建新的设计工具

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| COLOR-01~04 | Phase 1 | Pending |
| COMP-01~04 | Phase 2 | Pending |
| COLLAB-01~03 | Phase 3 | Pending |
| TEST-01~03 | Phase 4 | Pending |
