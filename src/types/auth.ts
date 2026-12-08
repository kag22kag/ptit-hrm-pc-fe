export type PortalRole = 'HR' | 'EMPLOYEE';

export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  roleLabel: string;
  organization: string;
  portalRole: PortalRole;
  employeeCode?: string;
  department?: string;
  avatarUrl?: string;
}

export interface AuthSession {
  accessToken: string;
  user: AuthUser;
}

export interface ForgotPasswordRequest {
  identifier: string;
}

export interface ForgotPasswordResponse {
  message: string;
  sentTo: string;
}
