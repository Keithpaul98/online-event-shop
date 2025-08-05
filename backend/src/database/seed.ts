import fs from 'fs';
import path from 'path';
import { db } from './connection';

export class SeedRunner {
    private seedsPath: string;

    constructor() {
        this.seedsPath = path.join(__dirname, 'seeds');
    }

    // Get list of seed files
    private getSeedFiles(): string[] {
        if (!fs.existsSync(this.seedsPath)) {
            console.log('📁 Creating seeds directory...');
            fs.mkdirSync(this.seedsPath, { recursive: true });
            return [];
        }

        return fs.readdirSync(this.seedsPath)
            .filter(file => file.endsWith('.sql'))
            .sort();
    }

    // Execute a single seed file
    private async executeSeed(filename: string): Promise<void> {
        const filePath = path.join(this.seedsPath, filename);
        const sql = fs.readFileSync(filePath, 'utf8');

        console.log(`🌱 Executing seed: ${filename}`);

        try {
            await db.query(sql);
            console.log(`✅ Seed completed: ${filename}`);
        } catch (error) {
            console.error(`❌ Seed failed: ${filename}`, error);
            throw error;
        }
    }

    // Run all seed files
    public async runSeeds(): Promise<void> {
        try {
            console.log('🌱 Starting database seeding...');

            const seedFiles = this.getSeedFiles();

            if (seedFiles.length === 0) {
                console.log('ℹ️ No seed files found');
                return;
            }

            console.log(`📋 Found ${seedFiles.length} seed files:`);
            seedFiles.forEach(file => console.log(`  - ${file}`));

            // Execute seed files
            for (const filename of seedFiles) {
                await this.executeSeed(filename);
            }

            console.log('🎉 All seeds completed successfully!');

        } catch (error) {
            console.error('❌ Seeding failed:', error);
            throw error;
        }
    }

    // Clear all data (for development/testing)
    public async clearData(): Promise<void> {
        try {
            console.log('⚠️ Clearing all data...');

            // Disable foreign key checks temporarily
            await db.query('SET session_replication_role = replica;');

            // Get all table names
            const result = await db.query(`
        SELECT tablename 
        FROM pg_tables 
        WHERE schemaname = 'public' 
        AND tablename != 'migrations'
      `);

            // Truncate all tables
            for (const row of result.rows) {
                await db.query(`TRUNCATE TABLE ${row.tablename} CASCADE`);
                console.log(`🗑️ Cleared table: ${row.tablename}`);
            }

            // Re-enable foreign key checks
            await db.query('SET session_replication_role = DEFAULT;');

            console.log('✅ All data cleared');

        } catch (error) {
            console.error('❌ Failed to clear data:', error);
            throw error;
        }
    }

    // Reset database (clear + seed)
    public async resetDatabase(): Promise<void> {
        try {
            console.log('🔄 Resetting database...');
            await this.clearData();
            await this.runSeeds();
            console.log('🎉 Database reset completed!');
        } catch (error) {
            console.error('❌ Database reset failed:', error);
            throw error;
        }
    }
}

// CLI interface for running seeds
if (require.main === module) {
    const runner = new SeedRunner();
    const command = process.argv[2];

    (async () => {
        try {
            switch (command) {
                case 'run':
                    await runner.runSeeds();
                    break;
                case 'clear':
                    await runner.clearData();
                    break;
                case 'reset':
                    await runner.resetDatabase();
                    break;
                default:
                    console.log('Usage: npm run seed [run|clear|reset]');
                    console.log('  run   - Run all seed files');
                    console.log('  clear - Clear all data (except migrations)');
                    console.log('  reset - Clear data and run seeds');
            }
        } catch (error) {
            console.error('Seed command failed:', error);
            process.exit(1);
        } finally {
            await db.close();
        }
    })();
}