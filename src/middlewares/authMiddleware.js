import jwt from 'jsonwebtoken';

export const checkAuth = (req, res, next) => {
    const token = req.cookies.token;
    

    if (!token) {
        req.user = null;
        res.locals.user = null;
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded;
        res.locals.user = decoded;
        next();
    } catch (e) {
        req.user = null;
        res.locals.user = null;
        next();
    }
};

export const checkAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).send("Você precisa estar logado.");
    }
    if (req.user.role !== 'admin') {
        return res.status(403).send("Acesso negado.");
    }
    next();
};