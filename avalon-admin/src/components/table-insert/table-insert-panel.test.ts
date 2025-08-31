import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import TableInsertPanel from './table-insert-panel.vue'

describe('TableInsertPanel', () => {
  it('应该正确渲染组件', () => {
    const wrapper = mount(TableInsertPanel)
    
    expect(wrapper.find('.table-insert-panel').exists()).toBe(true)
    expect(wrapper.find('.size-grid').exists()).toBe(true)
    expect(wrapper.find('.size-info').exists()).toBe(true)
  })



  it('应该显示10x10的表格大小选择网格', () => {
    const wrapper = mount(TableInsertPanel)
    const cells = wrapper.findAll('.size-cell')
    
    expect(cells).toHaveLength(100) // 10x10 = 100个单元格
  })

  it('应该在初始状态下显示0 × 0', () => {
    const wrapper = mount(TableInsertPanel)
    
    const sizeInfo = wrapper.find('.size-info')
    expect(sizeInfo.text()).toBe('0 × 0')
  })

  it('应该正确处理表格大小选择', async () => {
    const wrapper = mount(TableInsertPanel)
    
    // 点击第一个单元格 (1x1)
    await wrapper.find('.size-cell').trigger('click')
    
    // 检查是否发出了insert事件
    const emitted = wrapper.emitted()
    expect(emitted.insert).toBeTruthy()
    
    // 验证事件数据
    const insertEvents = emitted.insert as any[]
    expect(insertEvents[0][0].rows).toBe(1)
    expect(insertEvents[0][0].cols).toBe(1)
  })



  it('应该在点击单元格时发出正确的事件', async () => {
    const wrapper = mount(TableInsertPanel)
    
    // 选择2x2表格
    const cells = wrapper.findAll('.size-cell')
    await cells[3].trigger('click') // 点击第4个单元格 (2x2)
    
    // 检查是否发出了insert事件
    const emitted = wrapper.emitted()
    expect(emitted.insert).toBeTruthy()
    
    const insertEvents = emitted.insert as any[]
    expect(insertEvents).toBeDefined()
    expect(insertEvents[0][0]).toBeDefined()
    expect(insertEvents[0][0].rows).toBe(2)
    expect(insertEvents[0][0].cols).toBe(2)
  })





  it('应该正确处理鼠标悬停效果', async () => {
    const wrapper = mount(TableInsertPanel)
    
    const cells = wrapper.findAll('.size-cell')
    await cells[5].trigger('mouseenter') // 悬停在第6个单元格
    
    // 检查悬停状态是否在UI中反映
    const hoverCells = wrapper.findAll('.size-cell.hover')
    expect(hoverCells.length).toBeGreaterThan(0)
    
    // 检查行列个数显示
    const sizeInfo = wrapper.find('.size-info')
    expect(sizeInfo.text()).toContain('2 × 3')
    
    // 测试行悬停
    const rows = wrapper.findAll('.size-row')
    await rows[2].trigger('mouseenter') // 悬停在第3行
    
    await wrapper.trigger('mouseleave')
    const hoverCellsAfter = wrapper.findAll('.size-cell.hover')
    expect(hoverCellsAfter.length).toBe(0)
  })
}) 