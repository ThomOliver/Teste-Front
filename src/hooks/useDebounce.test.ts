import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

import { useDebounce } from './useDebounce'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('deve retornar o valor inicial imediatamente', () => {
    const { result } = renderHook(() => useDebounce('teste', 500))

    expect(result.current).toBe('teste')
  })

  it('deve atualizar o valor após o delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: {
          value: 'inicial',
          delay: 500,
        },
      }
    )

    rerender({
      value: 'alterado',
      delay: 500,
    })

    expect(result.current).toBe('inicial')

    act(() => {
      vi.advanceTimersByTime(500)
    })

    expect(result.current).toBe('alterado')
  })
})