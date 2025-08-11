/** backend
 * step 1 create an index .js file and install (npm init) to intall he package.json nodemodules etc
 * install express(for creating api server in less lines than node js),install mongoose (database),install nodemon for run on live without refreshing, dotenv(for hiding port),bcyptjs,cookieparser,jwt,jsonwebtoken
 * step 2 create server in index.js
 * step 3 import dotenv in index.js and create a file .env to write the port number
 * 
 * step 4 create usermodel.js 
 * import mongoose 
 * create variable called userschema which creates a schema and export schema using model
 * (schema is basically a blueprint and model is the actual buliding )
 * export User
 * 
 * step 5 create user.js
 * create a variable function register which is async function which has 2 parameter req res whch helps create a user 
 * ftech fullname email andd password from the req.body and cheeck conditions then create the user
 * export register
 * 
 * step 6 create database.js
 * creating database connection function which will have a function called connection which is asynchronus
 * mongoose.connect(pass the url of mongo_uri)
 * if it got connect we will write mobgodb connected successfylly
 * export databaseconnection and import it in index.js
 * 
 * step 7 middleware in index.js to create server
 * app.use(express.json)
 * app.use(cookieparser)
 * app.use(express.urlencoded)
 * middleware helps in changing the data to readble format 
 * 
express.urlencoded({ extended: true })	Parses form data (URL-encoded)	....When handling HTML form submissions
express.json()	Parses JSON data.....	When handling API requests (React, mobile apps, etc.)
cookieParser()	Parses cookies from requests.....	When handling authentication (JWT, sessions, etc.)
*
*step 8 network access

*step 9 create userroute.js
express conatians a function called router
   The user fills out a registration form (on the frontend).
2️⃣ The frontend sends a POST request to (/register) route with fullName, email, and password.
3️⃣ Your backend validates the data (checks if it's complete and unique).
4️⃣ If everything is valid, the user is saved in the database.
5️⃣ The server responds with a success message like:

step 10 
import userroute in index.js and create api 
//creating an api that redirects to userroute ....POST http://localhost:3000/api/v1/user/register
Request → /api/v1/user/register → userRoute → Calls register function → Saves user → Sends response

step 11 testing using postman or thunder client
database connected succesfully and account created successfully

step 12 hash the password(convert plain text to hash)
import bycrypt in register function

step 13 login and logout function same as register with token jwt

frontend****************

*/