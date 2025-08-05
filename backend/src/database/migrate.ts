import fs from 'fs';
import path from 'path';
import { db } from './connection';

interface Migration {
    id: number;
    filename: string;
    executed_at: Date;
}

export class MigrationRunner {
    private migrationsPath: string;

    constructor() {
        this.migrationsPath = path.join(__dirname, 'migrations');
    }

    // Create migrations table if it doesn't exist
    private async createMigrationsTable(): Promise<void> {
        const query = `
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

        await db.query(query);
        console.log('✅ Migrations table ready');
    }

    // Get list of executed migrations
    private async getExecutedMigrations(): Promise<Migration[]> {
        const result = await db.query<Migration>('SELECT * FROM migrations ORDER BY id');
        return result.rows;
    }

    // Get list of migration files
    private getMigrationFiles(): string[] {
        if (!fs.existsSync(this.migrationsPath)) {
            console.log('📁 Creating migrations directory...');
            fs.mkdirSync(this.migrationsPath, { recursive: true });
            return [];
        }

        return fs.readdirSync(this.migrationsPath)
            .filter(file => file.endsWith('.sql'))
            .sort();
    }

    // Execute a single migration
    private async executeMigration(filename: string): Promise<void> {
        const filePath = path.join(this.migrationsPath, filename);
        const sql = fs.readFileSync(filePath, 'utf8');

        console.log(`🔄 Executing migration: ${filename}`);

        await db.transaction(async (client) => {
            // Execute the migration SQL
            await client.query(sql);

            // Record the migration as executed
            await client.query(
                'INSERT INTO migrations (filename) VALUES ($1)',
                [filename]
            );
        });

        console.log(`✅ Migration completed: ${filename}`);
    }

    // Run all pending migrations
    public async runMigrations(): Promise<void> {
        try {
            console.log('🚀 Starting database migrations...');

            // Ensure migrations table exists
            await this.createMigrationsTable();

            // Get executed migrations and available migration files
            const executedMigrations = await this.getExecutedMigrations();
            const migrationFiles = this.getMigrationFiles();

            const executedFilenames = new Set(executedMigrations.map(m => m.filename));
            const pendingMigrations = migrationFiles.filter(file => !executedFilenames.has(file));

            if (pendingMigrations.length === 0) {
                console.log('✅ No pending migrations');
                return;
            }

            console.log(`📋 Found ${pendingMigrations.length} pending migrations:`);
            pendingMigrations.forEach(file => console.log(`  - ${file}`));

            // Execute pending migrations
            for (const filename of pendingMigrations) {
                await this.executeMigration(filename);
            }

            console.log('🎉 All migrations completed successfully!');

        } catch (error) {
            console.error('❌ Migration failed:', error);
            throw error;
        }
    }

    // Rollback last migration (for development)
    public async rollbackLastMigration(): Promise<void> {
        try {
            const executedMigrations = await this.getExecutedMigrations();

            if (executedMigrations.length === 0) {
                console.log('ℹ️ No migrations to rollback');
                return;
            }

            const lastMigration = executedMigrations[executedMigrations.length - 1];

            console.log(`⚠️ Rolling back migration: ${lastMigration.filename}`);
            console.log('⚠️ Note: This will only remove the migration record, not undo the changes');

            await db.query('DELETE FROM migrations WHERE filename = $1', [lastMigration.filename]);

            console.log('✅ Migration record removed');

        } catch (error) {
            console.error('❌ Rollback failed:', error);
            throw error;
        }
    }

    // Get migration status
    public async getStatus(): Promise<void> {
        try {
            await this.createMigrationsTable();

            const executedMigrations = await this.getExecutedMigrations();
            const migrationFiles = this.getMigrationFiles();

            console.log('\n📊 Migration Status:');
            console.log(`Total migration files: ${migrationFiles.length}`);
            console.log(`Executed migrations: ${executedMigrations.length}`);

            const executedFilenames = new Set(executedMigrations.map(m => m.filename));
            const pendingMigrations = migrationFiles.filter(file => !executedFilenames.has(file));

            if (pendingMigrations.length > 0) {
                console.log(`Pending migrations: ${pendingMigrations.length}`);
                pendingMigrations.forEach(file => console.log(`  ⏳ ${file}`));
            }

            if (executedMigrations.length > 0) {
                console.log('\nExecuted migrations:');
                executedMigrations.forEach(migration => {
                    console.log(`  ✅ ${migration.filename} (${migration.executed_at.toISOString()})`);
                });
            }

        } catch (error) {
            console.error('❌ Failed to get migration status:', error);
            throw error;
        }
    }
}

// CLI interface for running migrations
if (require.main === module) {
    const runner = new MigrationRunner();
    const command = process.argv[2];

    (async () => {
        try {
            switch (command) {
                case 'up':
                    await runner.runMigrations();
                    break;
                case 'status':
                    await runner.getStatus();
                    break;
                case 'rollback':
                    await runner.rollbackLastMigration();
                    break;
                default:
                    console.log('Usage: npm run migrate [up|status|rollback]');
                    console.log('  up       - Run all pending migrations');
                    console.log('  status   - Show migration status');
                    console.log('  rollback - Rollback last migration (dev only)');
            }
        } catch (error) {
            console.error('Migration command failed:', error);
            process.exit(1);
        } finally {
            await db.close();
        }
    })();
}