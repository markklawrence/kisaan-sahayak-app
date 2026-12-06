import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

describe('Kisaan Sahayak', () => {
  it('shows the sign-in screen when no session exists', () => {
    localStorage.clear()
    render(<BrowserRouter><App /></BrowserRouter>)
    expect(screen.getByText('Welcome back')).toBeInTheDocument()
  })
})
