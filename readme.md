# Architecture overview:
### Below I have specify dircrtory structure and it usage : 
```
config -> configuration files (like db, env ...)
controller -> controller files
cron -> schedule job
entity -> db schema defination
helper -> helper functions (like response helper)
middleware -> middleware files (like auth middleware, validation middleware)
repository -> db level operations 
route -> routes
service -> business level operations 
validator -> request payload validator
.env -> store secret information and env values
index.js -> main entry point
```

### Architecture working flow : 
```
index.js -> route -> middleware valition (if needed) -> controller -> service -> repository -> return to client
```

# Project Installation and run

#### Specification
> create a .env file, you will get the example value from .env.example file

#### Installation
> npm i

#### How to Run 
> node index.js (without watch mode) </br>
> nodemon index.js (with watch mode also your system need nodemon installed) </br>
> node --watch index.js (with watch mode also your system need node version >22, mine is 22.21.1) </br>


# Note
- For timeout detection I have used cron/scheduler, and I set timeout for 5mins.
- I am executing a schedule job in each 1 min.
- This scheduler method is not good enough for production and also not optimized method because we cannot execute unnecessary db operation it will take resource.

# Api Defination

#### 1. http://localhost/task/create-jwt-test (POST)
- This route is for generate jwt token for each node (static route).
- For create a new jwt with new node id go to service/task.service.js file then navigate to createJWT() function and just change node_id.
- lets assume somehow node_id is associate with users, and user get the JWT token & with that token node_id is mapped.

#### 2. http://localhost/task/ (POST)
- This route is for create new task with some payload (define below).
```
{
    "task_id": "task-001",
    "task_type": "email_send",
    "task_details": "test task",
    "assigned_node_id": "node-123"
}
```
- This route is for admin only and for the time beling I haven't implemented any auth process for admin so this route is open route.


#### 3. http://localhost/task/ (GET)
- To get assign task list 
- It need Bearer token
- Lets assunme somehow loggedin user get this token

#### 4. http://localhost/task/:taskID (PATCH)
- This route is for update task with specific payload (define below)
```
{
    "status" : "in_progress",
    "idempotency_key": "test_key"
}
```
- It need Bearer token
- Lets assunme somehow loggedin user get this token

#### 4. http://localhost/task/:taskID/reassign (POST)
- This route is for create new task with some payload (define below).
```
{
    "new_node_id": "node-123"
}
```
- This route is for admin only and for the time beling I haven't implemented any auth process for admin so this route is open route.

