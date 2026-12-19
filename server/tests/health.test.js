import { describe, test, expect } from "@jest/globals";
import request from "supertest";

import app from '../app.js'

describe("Health API", () => {
    test('should return API running status', async () => {
        const response = await request(app).get('/health')
        expect(response.status).toBe(200)
        expect(response.body.success).toBe(true)
        expect(response.body.msg).toBe("Api Running")
    })
})