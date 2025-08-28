import mysql from 'serverless-mysql'

export const conexion = mysql({
    config:{
        host: 'nozomi.proxy.rlwy.net',
        user: 'root',
        password: 'YWKJJEGmBgIQBWlpvTgqtMuREhqQoowU',
        port: 40207,
        database: 'railway'
    }
})