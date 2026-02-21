import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import request from 'supertest'
import { app } from '../index'
import * as dogController from '../controllers/dogController'

vi.mock('../controllers/dogController')

const mockedImageUrl = 'https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg'

describe('Dog routes', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });
    afterEach(() => {
        vi.resetAllMocks();
    });


    test('GET /api/dogs/random returns mocked dog image URL', async () => {
        vi.mocked(dogController.getDogImage).mockImplementation(
            async (_req: any, res: any) => {
                res.status(200).json({
                    success: true,
                    data: {
                        imageUrl: mockedImageUrl,
                        status: 'success'
                    }
                })
            })

        const response = await request(app).get('/api/dogs/random')

        expect(response.status).toBe(200)
        expect(response.body.success).toBe(true)
        expect(response.body.data.imageUrl).toBe(mockedImageUrl)
    })
})