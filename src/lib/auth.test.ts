import { describe, it, expect } from 'vitest'
import { loginWithCredentials } from '@/lib/auth'

describe('Auth Integration', () => {
  it('should successfully login with valid credentials', async () => {
    const result = await loginWithCredentials('user', 'user123')
    
    expect(result).toHaveProperty('accessToken')
    expect(result).toHaveProperty('refreshToken')
    expect(typeof result.accessToken).toBe('string')
    expect(typeof result.refreshToken).toBe('string')
    expect(result.accessToken.length).toBeGreaterThan(0)
    expect(result.refreshToken.length).toBeGreaterThan(0)
  })

  it('should fail with invalid credentials', async () => {
    await expect(loginWithCredentials('invalid', 'invalid')).rejects.toThrow('Login failed')
  })
})