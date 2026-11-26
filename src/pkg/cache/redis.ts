import Redis from "ioredis";
import { ICache } from "./cache.interface";
interface Iredisconfig {
    host:string,
    port: number,
    password: string
}

export class redisCacheProvider implements ICache{
    private readonly cli: Redis;
    constructor(config:Iredisconfig) {
        this.cli = new Redis({
            host: config.host,
            port: config.port,
            password: config.password,
            lazyConnect: true,
            maxLoadingRetryTime: 3
        });
        this.cli.on('error', (err:Error) => console.log("failed to connect redis", err.message))
        this.cli.connect().catch((err:Error) => console.log("failed to connect redis", err.message));
    }
    async set(key:string, value:string, ttl:number) {
        return this.cli.set(key, value, 'EX', ttl)
    }
    async get(key:string) {
        return this.cli.get(key)
    }
    async del(key:string) {
        return this.cli.del(key)
    }
    async ttl(key:string) {
        return this.cli.ttl(key)
    }
}