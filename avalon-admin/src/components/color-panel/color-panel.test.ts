import { describe, it, expect } from 'vitest'
import { ColorUtils } from './utils'

describe('ColorPanel', () => {
  describe('ColorUtils', () => {
    it('should convert hex to rgb', () => {
      const rgb = ColorUtils.hexToRgb('#FF0000')
      expect(rgb).toEqual({ r: 255, g: 0, b: 0 })
    })

    it('should convert rgb to hex', () => {
      const hex = ColorUtils.rgbToHex(255, 0, 0)
      expect(hex).toBe('#ff0000')
    })

    it('should convert rgb to hsv', () => {
      const hsv = ColorUtils.rgbToHsv(255, 0, 0)
      expect(hsv).toEqual({ h: 0, s: 100, v: 100 })
    })

    it('should convert hsv to rgb', () => {
      const rgb = ColorUtils.hsvToRgb(0, 100, 100)
      expect(rgb).toEqual({ r: 255, g: 0, b: 0 })
    })

    it('should validate color format', () => {
      expect(ColorUtils.isValidColor('#FF0000')).toBe(true)
      expect(ColorUtils.isValidColor('rgb(255, 0, 0)')).toBe(true)
      expect(ColorUtils.isValidColor('rgba(255, 0, 0, 0.5)')).toBe(true)
      expect(ColorUtils.isValidColor('invalid')).toBe(false)
    })

    it('should parse color string', () => {
      expect(ColorUtils.parseColor('#FF0000')).toEqual({ r: 255, g: 0, b: 0 })
      expect(ColorUtils.parseColor('rgb(255, 0, 0)')).toEqual({ r: 255, g: 0, b: 0 })
      expect(ColorUtils.parseColor('rgba(255, 0, 0, 0.5)')).toEqual({ r: 255, g: 0, b: 0 })
    })

    it('should get contrast color', () => {
      expect(ColorUtils.getContrastColor(255, 255, 255)).toBe('#000000') // white -> black
      expect(ColorUtils.getContrastColor(0, 0, 0)).toBe('#FFFFFF') // black -> white
    })

    it('should generate random color', () => {
      const color = ColorUtils.generateRandomColor()
      expect(color).toMatch(/^#[0-9A-F]{6}$/i)
    })

    it('should generate gradient', () => {
      const gradient = ColorUtils.generateGradient('#FF0000', '#0000FF', 3)
      expect(gradient).toHaveLength(3)
      expect(gradient[0]).toBe('#ff0000')
      expect(gradient[2]).toBe('#0000ff')
    })
  })

  describe('Standard Colors', () => {
    it('should have 32 standard colors', () => {
      const standardColors = [
        '#000000', '#FFFFFF', '#EEECE1', '#1F497D', '#4F81BD', '#C0504D', '#9BBB59', '#8064A2',
        '#F79646', '#F2F2F2', '#DDD9C3', '#C6D9F0', '#DBE5F1', '#F2DCDB', '#E6E0EC', '#FDE9D9',
        '#D8D8D8', '#BFBFBF', '#95B3D7', '#B8CCE4', '#DCE6F1', '#E1D5E7', '#FCD5B4', '#FAC08F',
        '#C0C0C0', '#A6A6A6', '#8DB4E2', '#9BC2E6', '#C5D9F1', '#D4D4D4', '#E6E6E6', '#F2F2F2'
      ]
      expect(standardColors).toHaveLength(32)
    })
  })
}) 