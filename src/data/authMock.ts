import type { AuthSession } from '../types/auth';

export const MOCK_AUTH_SESSION: AuthSession = {
  accessToken: 'mock-jwt-ptit-hrm-manager-token',
  user: {
    id: 'USR-001',
    fullName: 'User 1',
    email: 'admin@ptit.edu.vn',
    phone: '0912345678',
    roleLabel: 'Quản lý',
    organization: 'PTIT HRM',
  },
};

export const MOCK_DEMO_CREDENTIALS = {
  identifier: 'admin@ptit.edu.vn',
  password: 'Password@123',
};
