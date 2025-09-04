/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UsersService {
    /**
     * Get all users
     * @returns any Returns list of users
     * @throws ApiError
     */
    public static usersControllerFindAll(): CancelablePromise<Array<{
        id?: number;
        name?: string;
        email?: string;
    }>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users',
        });
    }
}
