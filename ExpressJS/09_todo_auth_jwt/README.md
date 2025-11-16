Bcrypt: we never store user password as plain text for security purpose.
bcryppt is a cryptographic hashing library used to hash password before saving them in DB. We can never convert the hash back to original password.
bycrpt uses: 
1.)Salt: add a random salt (value) to password before hashing.
2.)Hashing algo. : brcypt uses a slow, secure algorithm to hash the salted password.
3.)Round (Cost Factory): how many time iteration perform. If the cost factor is N, the algorithm will perform 2^N rounds of hashing. Ideal Value: 10 

Work Flow: 

<!-- Generate hash password -->
const bcrypt = require("bcryptjs");
const hashedPassword = await bcrypt.hash(password, saltRoundsValue);

<!-- Now to compare -->
const isPasswordMatch = await bcrypt.compare(password, user.password);   
)->) Here user.password is the user DB hash password it return true/false.



<!-- JWT Token -->
Now  create routes> Its time to assigin a jwt to user token so they don't need to login again and again. Simple user login/register --> assign token --> req.token --> verify with token.

<!-- Generate part -->
1.) npm i jsonwebtoken
2.) const jwt = require("jsonwebtoken");
) After user login/register
3.) const token = jwt.sign(
        {id: user._id},             --->(payload)
        process.env.JWT_SECRET,     --->(Secret key)
        { expiresIn: "1d"}          ---> expire In 
    );
4.) Send JWT token to browser as  cookie
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,     --> this is true in production
        maxAge: 24 * 60 * 60 * 1000,   --> 1 day
    });

<!-- verify jwt part -->
To verify this we need to assign a middlewate before protected route.
1.) npm i cookie-parser
2.) In index.js -> const cookiePareser = require("cookie-parser");
3.)              ->  app.use(cookieParser());
4.)  Create a authMiddleware : responsible for check jwt token in cookie.
5.) const jwt = require("jsonwebtoken");
    const verifyToken = (req, res, next)=>{
        try{
            const token = req.cookies.token;
            if(!token){
                return res.redirect("/auth/login");
            }
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            <!-- attach the user id with request -->
            req.user = { id: decoded.id };
            next();
        }catch(error){
            console.log("Error");
            return res.redirect("/auth/login");
        }
    }