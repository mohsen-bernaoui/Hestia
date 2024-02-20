// Import necessary modules and dependencies

const autoLogin = async (req, res, next) => {
    try {
        const authToken = req.cookies.authToken;

        if (!authToken) {
            // No token found, user is not logged in
            return next();
        }

        // Verify the token
        const decoded = jwt.verify(authToken, 'Baha27777410');

        // Fetch user data based on the decoded token (you may need a database query here)
        const user = await User.findById(decoded.sub);

        if (!user) {
            // Token is invalid or user not found
            return next();
        }

        // Log the user in
        req.login(user, { session: false }, (error) => {
            if (error) {
                console.error('Auto-login failed:', error);
                return next();
            }

            // Continue with the request, the user is now authenticated
            return next();
        });
    } catch (error) {
        console.error('An unexpected error occurred during auto-login:', error);
        return next();
    }
};

module.exports = autoLogin;
