export type UserRole = 'super-admin' | 'admin' | 'customer';

export class User {
    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly email: string,
        public readonly passwordHash: string,
        public readonly role: UserRole,
        public readonly contact: string
    ) { }

    isAdmin(): boolean {
        return this.role === 'admin' || this.role === 'super-admin';
    }

    isSuperAdmin(): boolean {
        return this.role === 'super-admin';
    }
}
