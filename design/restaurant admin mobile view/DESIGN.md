---
name: Smart Hospitality Mobile
colors:
  surface: '#fbf8ff'
  surface-dim: '#d5d8f6'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f2ff'
  surface-container: '#ececff'
  surface-container-high: '#e5e6ff'
  surface-container-highest: '#dee1fe'
  on-surface: '#161a30'
  on-surface-variant: '#494454'
  inverse-surface: '#2b2f46'
  inverse-on-surface: '#f0efff'
  outline: '#7a7486'
  outline-variant: '#cac3d7'
  surface-tint: '#663dd9'
  primary: '#3c00a5'
  on-primary: '#ffffff'
  primary-container: '#5425c7'
  on-primary-container: '#c4b3ff'
  inverse-primary: '#cdbdff'
  secondary: '#984800'
  on-secondary: '#ffffff'
  secondary-container: '#fe8933'
  on-secondary-container: '#652e00'
  tertiary: '#5f2400'
  on-tertiary: '#ffffff'
  tertiary-container: '#843400'
  on-tertiary-container: '#ffa980'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e7deff'
  primary-fixed-dim: '#cdbdff'
  on-primary-fixed: '#1f005f'
  on-primary-fixed-variant: '#4e1bc1'
  secondary-fixed: '#ffdbc8'
  secondary-fixed-dim: '#ffb689'
  on-secondary-fixed: '#321300'
  on-secondary-fixed-variant: '#743500'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb693'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7a3000'
  background: '#fbf8ff'
  on-background: '#161a30'
  surface-variant: '#dee1fe'
  primary-tint: '#F0EBFF'
  success: '#16A36A'
  warning: '#F5A623'
  danger: '#E5484D'
  info: '#3985E8'
  background-main: '#F8F9FC'
  surface-card: '#FFFFFF'
  text-secondary: '#7A8093'
  border-subtle: '#E5E7EB'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.25rem
  space-xl: 1.5rem
---

# SmartRestro Mobile UI/UX Design System

## Brand & Visual Direction
- **Identity:** SmartRestro Multi-restaurant SaaS mobile management app for restaurant owners and authorized staff.
- **Form Factor:** Mobile-first (390x844 viewport, touch-friendly min 44px tap targets, safe areas, status bars, bottom navigation).
- **Style:** Clean, premium, modern SaaS mobile experience. Soft surfaces, subtle cards, crisp hierarchy.

## Color Palette
- Primary Brand: Deep Purple `#5425C7`
- Primary Light / Tint: Lavender `#F0EBFF`
- Food & Promotion / Accent: Warm Orange `#FF8A34`
- Success / Active / Accepted: Green `#16A36A`
- Warning / Pending / Preparing: Amber `#F5A623`
- Danger / Rejected / Cancelled: Red `#E5484D`
- Info / Reports: Blue `#3985E8`
- Main Background: Soft White `#F8F9FC`
- Card Background: Pure White `#FFFFFF`
- Main Text / Headings: Dark Navy `#20243A`
- Secondary Text / Subtext: Grey `#7A8093`
- Border: `#E5E7EB`

## Typography
- Font Family: Inter, Plus Jakarta Sans, system sans-serif
- Scales: Display 24px/32px bold, Title 18px/24px semibold, Body 14px/20px regular, Caption 12px/16px medium.

## Component Patterns
- Fixed top navigation header with back button, screen title, and contextual status badge or action.
- Bottom Navigation bar (5 items: Home, Orders, Menu, Staff, More) with Deep Purple active state.
- Cards: `bg-white rounded-2xl p-4 shadow-sm border border-slate-100`.
- Status chips: Pill badges with colored background tint and bold status label.
- Form inputs: Clean mobile form controls with clear labels, helpful placeholders, and large touch action buttons.
