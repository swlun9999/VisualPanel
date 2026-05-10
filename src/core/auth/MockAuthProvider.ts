export enum UserRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  STAFF = 'staff'
}

export interface ShopUser {
  userId: string;
  userName: string;
  shopId: string;
  shopName: string;
  role: UserRole;
}

/**
 * MockAuthProvider
 * Replicated from legacy Swift MockAuthProvider.swift
 */
export class MockAuthProvider {
  currentUser: ShopUser | null = null;

  constructor() {
    this.currentUser = {
      userId: "mock-user-001",
      userName: "Dev Tester",
      shopId: "mock-shop-001",
      shopName: "Test Furniture Co.",
      role: UserRole.OWNER
    };
  }

  get isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}
