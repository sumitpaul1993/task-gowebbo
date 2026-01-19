import TaskIdempotencyEntity from "../entity/taskIdempotency.entity.js"

export const taskIdempotencyAddRepo = async function (data) {
    return new Promise((resolve, reject) => {
        TaskIdempotencyEntity.create(data).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

export const taskIdempotencyFindOneRepo = async function (query) {
    return new Promise((resolve, reject) => {
        TaskIdempotencyEntity.findOne(query).select(select).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

export const taskIdempotencyFindOneAndUpdateRepo = async function (query, updateData) {
    return new Promise((resolve, reject) => {
        TaskIdempotencyEntity.findOneAndUpdate(query, updateData, { new: true, upsert: true }).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

