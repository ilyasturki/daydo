import bcrypt from 'bcrypt'

/**
 * Hash a password securely using bcrypt.
 */
export async function hashPassword(password: string): Promise<string> {
    const saltRounds = 10 // Cost factor (higher = slower)
    return await bcrypt.hash(password, saltRounds)
}

/**
 * Verify a password against a bcrypt hash.
 */
export async function verifyPassword(
    password: string,
    hash: string,
): Promise<boolean> {
    return await bcrypt.compare(password, hash)
}
