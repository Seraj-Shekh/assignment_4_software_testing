import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import { getRandomDogImage } from '../services/dogService'

const mockedMessage = 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg'

describe('DogService.getRandomDogImage', () => {

    beforeEach(() => {
        global.fetch = vi.fn()
    })

    afterEach(() => {
        vi.resetAllMocks()
        vi.clearAllMocks()
    })

    test('Returns dog image with valid response', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: true,
            json: async () => ({
                message: mockedMessage,
                status: 'success'
            })
        } as Response)

        const result = await getRandomDogImage()

        expect(result.imageUrl).toBe(mockedMessage)
        expect(result.status).toBe('success')
        expect(fetch).toHaveBeenCalledOnce()
    })

    test('Throws error when API call fails', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: false,
            status: 500,
        } as Response)
        await expect(getRandomDogImage()).rejects.toThrow('Dog API returned status 500')
    })
})