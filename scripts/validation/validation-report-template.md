# 验证报告模板

## 项目信息

- **项目名称**: Open Design 生态集成
- **验证日期**: YYYY-MM-DD
- **验证人员**: [姓名/工具]
- **验证版本**: v1.0.0

## 验证概要

| 检查项 | 状态 | 说明 |
|--------|------|------|
| 文件完整性 | ✅/❌ | 所有必需文件是否存在 |
| Token 一致性 | ✅/❌ | CSS 和 JSON token 是否一致 |
| DESIGN.md 格式 | ✅/❌ | 是否符合 9 段式格式 |
| 文档完整性 | ✅/❌ | 文档是否准确完整 |

## 详细检查结果

### 1. 文件完整性检查

**检查脚本**: `scripts/validation/check-completeness.sh`

**检查结果**:
- 通过: X 项
- 失败: X 项
- 警告: X 项

**缺失文件列表**:
- [ ] 文件 1
- [ ] 文件 2

**备注**: ...

### 2. Token 一致性检查

**检查脚本**: `scripts/validation/check-tokens.sh`

**检查结果**:
- 通过: X 项
- 失败: X 项
- 警告: X 项

**CSS 变量统计**:
- 总数: X 个
- 命名规范: 符合/不符合

**JSON Token 统计**:
- 总数: X 个
- 格式: 有效/无效

**备注**: ...

### 3. DESIGN.md 格式检查

**检查脚本**: `scripts/validation/check-design-format.sh`

**检查结果**:
- 通过: X 项
- 失败: X 项
- 警告: X 项

**段落完整性**:
- [x] Visual Theme
- [x] Color
- [x] Typography
- [x] Spacing
- [x] Layout
- [x] Components
- [x] Motion
- [x] Voice
- [x] Anti-patterns

**备注**: ...

### 4. 文档完整性检查

**检查文件**:
- README.md
- USAGE.md
- docs/penpot-mcp/README.md
- docs/penpot-mcp/01-penpot-mcp-config.md
- docs/penpot-mcp/02-svg-workflow.md
- docs/penpot-mcp/03-claude-code-setup.md
- docs/penpot-mcp/05-troubleshooting.md

**检查结果**:
- [ ] 所有文档存在
- [ ] 内容准确
- [ ] 示例可运行
- [ ] 链接有效

**备注**: ...

## 问题汇总

| 序号 | 严重程度 | 问题描述 | 建议修复方案 | 状态 |
|------|----------|----------|--------------|------|
| 1 | 高/中/低 | ... | ... | 待修复/已修复 |
| 2 | 高/中/低 | ... | ... | 待修复/已修复 |

## 结论

### 总体评估

- **完整性**: X/10
- **一致性**: X/10
- **可用性**: X/10
- **文档质量**: X/10

### 建议

1. [建议 1]
2. [建议 2]
3. [建议 3]

### 下一步行动

- [ ] [行动 1]
- [ ] [行动 2]
- [ ] [行动 3]

---

**报告生成时间**: YYYY-MM-DD HH:MM:SS
**验证工具版本**: v1.0.0
