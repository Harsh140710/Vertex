import Redis from "ioredis";

declare const process: { env: { REDIS_URL?: string } };

const redis = new Redis(process.env.REDIS_URL!);

redis.on("connect", () => {
    console.log("Redis is Connected Successfully !!");
});

export default redis;