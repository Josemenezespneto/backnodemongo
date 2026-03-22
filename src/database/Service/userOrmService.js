const mongoose = require('mongoose');
const UserModel = require('../../models/user.model');

const UserOrmService = {

    async getAll() {
        return await UserModel.find();
    },
    async getById(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('ID inválido');
        }

        return await UserModel.findById(id);
    },
    async getByEmail(email) {
        return await UserModel.findOne({ email });
    },
    async create(data) {
        const user = new UserModel(data);
        return await user.save();
    },
    async update(id, data) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('ID inválido');
        }

        return await UserModel.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true
            }
        );
    },
    async delete(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('ID inválido');
        }

        return await UserModel.findByIdAndDelete(id);
    }
};

module.exports = UserOrmService;