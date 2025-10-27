import bcrypt from 'bcrypt';
const saltRounds = 10;
export async function hashPassword(plain) {
    return await bcrypt.hash(plain, saltRounds);
}
export async function verifyPassword(plain, hash) {
    return await bcrypt.compare(plain, hash);
}
//# sourceMappingURL=password.js.map