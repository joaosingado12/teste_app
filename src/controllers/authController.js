import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const userExist = await User.findOne({ where: { username } });
        if (userExist) return res.status(400).send("Usuário já existe");

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ username, password: hashedPassword, role: role || 'user' });
        
        res.status(201).send("Usuário criado!");
    } catch (error) {
        console.error(error);
        res.status(500).send("Erro no servidor");
    }
};

export const login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ where: { username } });
        if (!user) return res.status(400).send("Credenciais inválidas");

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).send("Credenciais inválidas");

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.SECRET_KEY,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, { httpOnly: true });
        res.redirect("/");
    } catch (error) {
        console.error(error);
        res.status(500).send("Erro no login");
    }
};

export const logout = (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
};