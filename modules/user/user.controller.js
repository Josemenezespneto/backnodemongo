const express = require('express');
const router = express.Router();

const UserService = require('./user.service')

router.get('/', async (req, res) => {
    try {
        const users = await UserService.getAll();
        return res.json(users);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const user = await UserService.getById(req.params.id);
        return res.json(user);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const user = await UserService.create(req.body);
        return res.status(201).json(user);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const user = await UserService.update(req.params.id, req.body);
        return res.json(user);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await UserService.delete(req.params.id);
        return res.json({ message: 'Usuário deletado com sucesso' });
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
});

module.exports = router;