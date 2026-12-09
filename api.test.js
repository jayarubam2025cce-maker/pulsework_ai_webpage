
import request from 'supertest';

import app from '../Server.js';

import { describe, test, expect } from '@jest/globals';

describe('User Management API Testing', () => {

    // Test 1: Get all users
    test('GET - Should return all users', async () => {

        const response = await request(app)
            .get('/users');

        expect(response.statusCode).toBe(200);

        expect(response.body.length).toBe(3);

    });

    // Test 2: Get user by ID
    test('GET - Should return user by ID', async () => {

        const response = await request(app)
            .get('/users/1');

        expect(response.statusCode).toBe(200);

        expect(response.body.name).toBe('Jayaruba');

    });

    // Test 3: User not found
    test('GET - Should return 404 for missing user', async () => {

        const response = await request(app)
            .get('/users/100');

        expect(response.statusCode).toBe(404);

        expect(response.body.message).toBe('User not found');

    });

    // Test 4: Validate correct user
    test('POST - Should accept valid user', async () => {

        const response = await request(app)
            .post('/users/validate')
            .send({
                name: 'Jayaruba',
                email: 'jayaruba@gmail.com'
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.valid).toBe(true);

    });

    // Test 5: Validate incorrect user
    test('POST - Should reject invalid user', async () => {

        const response = await request(app)
            .post('/users/validate')
            .send({
                name: '',
                email: 'invalidemail'
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.valid).toBe(false);

    });

});
