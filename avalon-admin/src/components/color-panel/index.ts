/**
 * 颜色面板选择器组件
 */

// 导出主组件
export { default as ColorPanel } from './color-panel.vue'

// 导出类型定义
export type {
  RGBColor,
  HSLColor,
  HSVColor,
  ColorPanelProps,
  ColorPanelEmits,
  ColorPanelState,
  ColorPanelConfig,
  ColorPickerOptions,
  ColorPanelExpose
} from './types'

// 导出工具函数
export { ColorUtils } from './utils'

// 导出枚举
export { ColorFormat } from './types'

// 默认导出
import ColorPanel from './color-panel.vue'
import { ColorUtils } from './utils'
import { ColorFormat } from './types'

export default {
  ColorPanel,
  ColorUtils,
  ColorFormat
} 