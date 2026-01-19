import TaskEntity from '../entity/task.entity.js'

export const taskAddRepo = async function (data) {
    return new Promise((resolve, reject) => {
        TaskEntity.create(data).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

export const taskFindOneRepo = async function (query, select) {
    return new Promise((resolve, reject) => {
        TaskEntity.findOne(query).select(select).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

export const taskFindRepo = async function (query, select) {
    return new Promise((resolve, reject) => {
        TaskEntity.find(query).select(select).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

export const taskUpdateRepo = async function (query, updateData) {
    return new Promise((resolve, reject) => {
        TaskEntity.updateMany(query, updateData, { new: true }).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}

export const taskFindOneAndUpdateRepo = async function (query, updateData) {
    return new Promise((resolve, reject) => {
        TaskEntity.findOneAndUpdate(query, updateData, { new: true }).then((data) => {
            resolve(data)
        }).catch((err) => {
            reject(err)
        })
    })
}
