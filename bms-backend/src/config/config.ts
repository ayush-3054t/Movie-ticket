import { config as conf } from 'dotenv'
conf();

const _config = {
    port: process.env.PORT,
    databaseUrl: process.env.MONGO_URI,
    accessTokenSecret:process.env.ACCESS_TOKEN_SECRET as string,
    refreshTokenSecret:process.env.REFRESH_TOKEN_SECRET as string,
    hashingSecret:process.env.HASH_SECRET as string
}

export const config = Object.freeze(_config)