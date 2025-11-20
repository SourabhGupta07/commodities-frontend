import { User, UserRole } from '../types/auth';

interface LoginPayload {
  email: string;
  password: string;
}

const fakeUsers: { email: string; password: string; role: UserRole }[] = [
  { email: 'manager@slooze.com', password: 'manager123', role: 'MANAGER' },
  { email: 'keeper@slooze.com', password: 'keeper123', role: 'STORE_KEEPER' },
];

export async function loginApi(payload: LoginPayload): Promise<User> {
  // Simulate API delay
  await new Promise((res) => setTimeout(res, 500));

  const found = fakeUsers.find(
    (u) => u.email === payload.email && u.password === payload.password
  );

  if (!found) {
    throw new Error('Invalid email or password');
  }

  const token = `fake-jwt-${found.role}-${Date.now()}`;

  return {
    email: found.email,
    role: found.role,
    token,
  };
}
