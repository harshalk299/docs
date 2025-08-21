import Database from 'better-sqlite3';
import { join } from 'path';
import { readFileSync, existsSync, mkdirSync } from 'fs';
const dataDir = join(process.cwd(), 'data');
if (!existsSync(dataDir))
    mkdirSync(dataDir);
const dbFile = join(dataDir, 'tripmate.db');
export const db = new Database(dbFile);
function runMigrations() {
    const sqlPath = join(process.cwd(), 'src', 'db', 'migrations.sql');
    const sql = readFileSync(sqlPath, 'utf-8');
    db.exec(sql);
}
runMigrations();
//# sourceMappingURL=conn.js.map