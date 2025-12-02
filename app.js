const app = require("./config/server");

/*const routeHome = require('./app/routes/home');
const routeAdmin = require('./app/routes/admin');
const routeCourses = require('./app/routes/courses');
const routeStudents = require('./app/routes/students');

routeHome(app);
routeAdmin(app);
routeCourses(app);
routeStudents(app);*/


app.listen(3000, () => {
    console.log("Server running on express!")
});