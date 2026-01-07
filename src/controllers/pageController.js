import User from '../models/User.js';

export const renderHome = (req, res) => {
    res.render('index');
};

export const renderLogin = (req, res) => {
    res.render('login');
};

export const renderAdminUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        // Em um app real, criariamos um arquivo views/admin.ejs
        let html = '<h1>Painel Admin</h1><ul>';
        users.forEach(u => html += `<li>${u.username} (${u.role})</li>`);
        html += '</ul><br><a href="/">Voltar</a>';
        res.send(html);
    } catch (error) {
        res.status(500).send("Erro ao buscar usuários");
    }
};