URL Shortner: Means a website where user can paste there link and get a short link.
Steps: 
1.) Create a index.js file
2.) Connect to DB : Here use atlas means online cloud free service (cluster0).
3.) Create a Model : URL Schema 
4.) Create a url router.
5.) Create the controller for url add in router.
6.) Now understand flow:
     req-> index.js-> router-> controller-> models-> controller-> response.
7.) Now create the controller function : majorly 3 functions
8.) Test it with postman
9.) Now we want a UI, So take the help of EJS. There are many template engine like EJS, handlebars, pug etc.


EJS implementation: 
1.) npm i ejs
2.) Set ejs view engine :- app.set("view engine)", "ejs") and path where is files :- require built in  path module & app.set("views", path.resolve("./views")) ;
3.) create ejs files in views folder.
4.) Set the api end point and res.render('fileName', { passVaraible here.....})

-----the name in input field we get that data in req.body & we need to parse it by : app.use(express.urlencoded({ extended: false}))



Remember this is just for practice do it har kaise but it is not neccessary to make it best. Just Try and  understand the logic.