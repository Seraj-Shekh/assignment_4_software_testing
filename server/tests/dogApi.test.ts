import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import request from 'supertest'
import { app } from '../index'
import * as dogService from '../services/dogService'

describe('Dog API', () => {

    beforeEach(() => {
        vi.clearAllMocks()
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    test('GET /api/dogs/random returns 500 on service error', async () => {
        vi.spyOn(dogService, 'getRandomDogImage').mockRejectedValue(
            new Error('Failed to fetch dog image: Network error')
        )

        const response = await request(app).get('/api/dogs/random')

        expect(response.status).toBe(500)
        expect(response.body.success).toBe(false)
        expect(response.body.error).toBe('Failed to fetch dog image: Network error')
    })
})