const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const passport = require('../Config/passport');
const User = require('../Models/user');


const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, birthDate, username, email, password, role } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName,
            lastName,
            birthDate,
            username,
            email,
            password: hashedPassword,
            // role,
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const loginUser = async (req, res, next) => {
    passport.authenticate('local', { session: false }, async (err, user, info) => {
        try {
            if (err || !user) {
                return res.status(401).json({ error: info ? info.message : 'Login failed' });
            }

            const isPasswordValid = await user.isValidPassword(req.body.password);

            if (!isPasswordValid) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }

            req.login(user, { session: false }, (error) => {
                if (error) {
                    return res.status(500).json({ error: 'Internal Server Error' });
                }

                const token = jwt.sign({ sub: user._id, role: user.role }, 'Baha27777410', {
                    expiresIn: '5h',
                });

                return res.json({ token });
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    })(req, res, next);
};
///update profil
const updateprofile = async(req,res) =>{
    try{
      
        const{firstName,lastName,birthDate,username,location,phoneNumber}=req.body;
        const userToUpdate = await User.findById(req.params.id);
        if (!userToUpdate) {
            return res.status(404).json({ error: 'User not found' });
        }
        userToUpdate.firstName=firstName;
        userToUpdate.lastName=lastName;
        userToUpdate.birthDate=birthDate;
        userToUpdate.username=username;
        userToUpdate.phoneNumber=phoneNumber;
        userToUpdate.location=location;
        await userToUpdate.save();
        res.json({message: 'Profile updated successfully',userToUpdate});
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Internal server Error'});
    }
}
// view other profil
const getinfouser = async(req,res) =>{
    try {
        const { username } = req.params;
        console.log('Username:', username);
        const userProfile = await User.findOne({ username });
    
        if (!userProfile) {
          return res.status(404).json({ message: 'User profile not found' });
        }
    
        res.json(userProfile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

module.exports = {
    registerUser,
    loginUser,
    updateprofile,
    getinfouser,
};