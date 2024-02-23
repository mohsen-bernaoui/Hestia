const autoLogin = async (req, res, next) => {
    try {
        const authToken = req.cookies.authToken;

        if (!authToken) {

            return next();
        }
        const decoded = jwt.verify(authToken, 'Baha27777410');
        const user = await User.findById(decoded.sub);
        if (!user) {
            return next();
        }
        req.login(user, { session: false }, (error) => {
            if (error) {
                console.error('Auto-login failed:', error);
                return next();
            }
            return next();
        });
    } catch (error) {
        console.error('An unexpected error occurred during auto-login:', error);
        return next();
    }
};

module.exports = autoLogin;
