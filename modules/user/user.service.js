const bcrypt = require('bcrypt');
const UserOrm = require('../../src/database/Service/userOrmService');

const UserService = {

    async getAll() {
        return await UserOrm.getAll();
    },

    async getById(id) {
        const user = await UserOrm.getById(id);

        if (!user) {
            throw new Error('Usuário não encontrado');
        }

        return user;
    },

    async create(data) {
        const userExists = await UserOrm.getByEmail(data.email);

        if (userExists) {
            throw new Error('Email já está em uso');
        }

        data.password = await bcrypt.hash(data.password, 10);

        return await UserOrm.create(data);
    },

    async update(id, data) {
        const user = await UserOrm.getById(id);

        if (!user) {
            throw new Error('Usuário não encontrado');
        }

        if (data.email && data.email !== user.email) {
            const emailExists = await UserOrm.getByEmail(data.email);
            if (emailExists) {
                throw new Error('Email já está em uso');
            }
        }

        return await UserOrm.update(id, data);
    },

    async delete(id) {
        const user = await UserOrm.getById(id);

        if (!user) {
            throw new Error('Usuário não encontrado');
        }

        return await UserOrm.delete(id);
    }

};

module.exports = UserService;