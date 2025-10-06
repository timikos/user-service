export const baseUrl = 'http://localhost'

export const ports = {
    NGINX: '80/api',
    BACKEND_USER: '4000',
    BACKEND_SEC: '5000',
}

export const endpoints = {
    kafkaSendMassage: '/sendMessage',
    userDb: {
        get: '/users',
        add: '/user/add',
        update: '/user/update',
        delete: '/user/delete',
        deleteAll: '/users'
    },
    userRedis: {
        get: '/users-redis',
        add: '/users-redis/add',
        deleteAll: '/users-redis/delete'
    },
    mongo: {
        get: '/list-mongo',
        add: '/list-mongo/add',
        deleteAll: '/list-mongo/deleteAll'
    }
}