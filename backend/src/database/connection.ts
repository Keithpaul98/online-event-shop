import { Pool, PoolClient, QueryResult } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'online_event_shop',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    max: 20, // Maximum number of clients in the pool
    idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
    connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
};

// Create connection pool
export const pool = new Pool(dbConfig);

// Database connection class
export class Database {
    private static instance: Database;
    private pool: Pool;

    private constructor() {
        this.pool = pool;
        this.setupEventHandlers();
    }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    private setupEventHandlers(): void {
        this.pool.on('connect', (client: PoolClient) => {
            console.log('📊 New database client connected');
        });

        this.pool.on('error', (err: Error) => {
            console.error('🚨 Database pool error:', err);
        });

        this.pool.on('remove', () => {
            console.log('📊 Database client removed from pool');
        });
    }

    // Execute a query with parameters
    public async query<T extends Record<string, any> = any>(text: string, params?: any[]): Promise<QueryResult<T>> {
        const start = Date.now();
        try {
            const result = await this.pool.query<T>(text, params);
            const duration = Date.now() - start;

            if (process.env.NODE_ENV === 'development') {
                console.log('📊 Query executed:', {
                    text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
                    duration: `${duration}ms`,
                    rows: result.rowCount
                });
            }

            return result;
        } catch (error) {
            console.error('🚨 Database query error:', {
                text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
                params,
                error: error instanceof Error ? error.message : error
            });
            throw error;
        }
    }

    // Get a client from the pool for transactions
    public async getClient(): Promise<PoolClient> {
        return await this.pool.connect();
    }

    // Execute multiple queries in a transaction
    public async transaction<T>(callback: (client: PoolClient) => Promise<T>): Promise<T> {
        const client = await this.getClient();

        try {
            await client.query('BEGIN');
            const result = await callback(client);
            await client.query('COMMIT');
            return result;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }

    // Test database connection
    public async testConnection(): Promise<boolean> {
        try {
            const result = await this.query('SELECT NOW() as current_time');
            console.log('✅ Database connection successful:', result.rows[0].current_time);
            return true;
        } catch (error) {
            console.error('❌ Database connection failed:', error);
            return false;
        }
    }

    // Close all connections
    public async close(): Promise<void> {
        await this.pool.end();
        console.log('📊 Database pool closed');
    }

    // Get pool status
    public getPoolStatus() {
        return {
            totalCount: this.pool.totalCount,
            idleCount: this.pool.idleCount,
            waitingCount: this.pool.waitingCount
        };
    }
}

// Export singleton instance
export const db = Database.getInstance();

// Helper function for common query patterns
export class QueryBuilder {
    // Build SELECT query with WHERE conditions
    static select(table: string, columns: string[] = ['*'], conditions?: Record<string, any>): { text: string; values: any[] } {
        const columnList = columns.join(', ');
        let text = `SELECT ${columnList} FROM ${table}`;
        const values: any[] = [];

        if (conditions && Object.keys(conditions).length > 0) {
            const whereClause = Object.keys(conditions)
                .map((key, index) => `${key} = $${index + 1}`)
                .join(' AND ');
            text += ` WHERE ${whereClause}`;
            values.push(...Object.values(conditions));
        }

        return { text, values };
    }

    // Build INSERT query
    static insert(table: string, data: Record<string, any>): { text: string; values: any[] } {
        const columns = Object.keys(data);
        const placeholders = columns.map((_, index) => `$${index + 1}`);
        const values = Object.values(data);

        const text = `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`;

        return { text, values };
    }

    // Build UPDATE query
    static update(table: string, data: Record<string, any>, conditions: Record<string, any>): { text: string; values: any[] } {
        const dataKeys = Object.keys(data);
        const conditionKeys = Object.keys(conditions);

        const setClause = dataKeys
            .map((key, index) => `${key} = $${index + 1}`)
            .join(', ');

        const whereClause = conditionKeys
            .map((key, index) => `${key} = $${dataKeys.length + index + 1}`)
            .join(' AND ');

        const text = `UPDATE ${table} SET ${setClause} WHERE ${whereClause} RETURNING *`;
        const values = [...Object.values(data), ...Object.values(conditions)];

        return { text, values };
    }

    // Build DELETE query
    static delete(table: string, conditions: Record<string, any>): { text: string; values: any[] } {
        const whereClause = Object.keys(conditions)
            .map((key, index) => `${key} = $${index + 1}`)
            .join(' AND ');

        const text = `DELETE FROM ${table} WHERE ${whereClause} RETURNING *`;
        const values = Object.values(conditions);

        return { text, values };
    }
}

// Export for use in other modules
export default db;