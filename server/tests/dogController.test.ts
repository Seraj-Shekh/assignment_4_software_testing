import { describe, expect, test, vi } from "vitest"
import { getDogImage } from "../controllers/dogController"

const createMockResponse = () => {
    const res: any = {}
    res.status = vi.fn().mockReturnThis()
    res.json = vi.fn()
    return res
}

describe('DogController.getDogImage', () => {
    test('Return dog image with valid request', async () => {
        const req: any = {}
        const res = createMockResponse()
        await getDogImage(req, res)
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
            success: true,
            data: expect.objectContaining({
                imageUrl: expect.any(String),
                status: 'success'
            })
        }))

    })
})