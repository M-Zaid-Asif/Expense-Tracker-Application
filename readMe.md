Professional Backend Project Setup
Initial Files
We have to create .gitignore and .env files. We have to add "type" : "module", in package.json and add "dev" : "nodemon src/index.js(entry point)", to run our backend server.

Install Perttier package as a dev-dependency.

Creating a new File ( using commands )
For creating new file in src directory, we will use the command "New-Item filesName -ItemType File" e-g New-Item app.js, constants.js, index.js -ItemType File

In constant file we will keep track of values, that remain same throughout the system.

For creating new folder, we use the command "mkdir filename, filename2 " e-g mkdir controllers, db, middlewares, models, routes, utils

Prettier
We have to install Prettier in order to maintain the code accuracy and syntax. 1- we install the prettier in every project as a dev dependency. 2- we create a file "prettierrc" where we configure the settings. 3- we create file name ".prettierignore" where we tell the prettier to ignore the certain files.

Mongoose and Express
We also have to install mongoose, express and dotenv packages.

Custom API response and error handling
We have to create a centralized structure for error handling, basically we use util folder for that.

When we want to standardize the api response and api error.

Status Code
Informational Responses 100 - 199 Successful responses 200 - 299 Redirection messages 300 - 399 Client Error responses 400 - 399 Server Error responses 500 - 599

File Uploading
File Uploader is always in separated file.

File uploading is not done on our local server. User upload the file, by using the multer we save the file temporarily on the local server and then on cloudinary server.

Middleware
Simple definition => Jana sa phla mujha milta hua jana. We will create a multer middleware.Multer give us access to req.files.

Middleware add more fields into requests.

When ever uploading file keep their controllers and routes separate.

Controllers and routers
When using router and controller from different files, so to use router we have to use middleware app.use().

To get data from form or json, we use req.body.

MongoDB
Every time a channel is subscribed new document will be created.

To count subscribers, we will count count the documents of channel created in the database, that how many times the document was created when subscribed and same goes for a user which will get us how many channels user has subscribed to.

Aggregation Pipeline
Aggregation is like a stage where you filter, group, or process data before passing it to the next step in your application.

In your example:

Stage 1 (Aggregation): From a dataset of 100 users, you apply some criteria (e.g., age > 18, active status, etc.) to select 50 users.

Stage 2 (Usage): The filtered 50 users are then used by the application, maybe for display, further processing, or analysis.

This approach is common in databases (e.g., MongoDB Aggregation Framework, SQL queries) and data pipelines, ensuring only relevant data moves to the next stage of the process.

Backend Summary
=> .env file => package.json => db connection => app.js and index.js => Models folder => Controllers => Middlewars => MongoDB Aggregation ( most complex )