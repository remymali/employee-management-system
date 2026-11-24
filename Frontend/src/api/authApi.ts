import {ApiClient} from '../services/config';
import type {LoginRequest, LoginResponse} from '../types/auth';

export const loginUser = async (credentials: LoginRequest): Promise<LoginResponse> => {    
    const response = await ApiClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
};