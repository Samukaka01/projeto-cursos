module.exports = (app) => {
    const adminCourseModel = app.app.models.adminCourseModel;
    const adminTeacherModel = app.app.models.adminTeacherModel;
    const adminStudentModel = app.app.models.adminStudentModel;


    app.get('/adminHome', (req, res) => {
        return res.render("adminFolder/adminHome/adminHome");
    });

    app.get('/adminRegisterCourse', (req, res) => {
        const connection = app.config.dbConnection();
        adminTeacherModel.listTeachers(connection, (error, professors) => {
            connection.end();

            if (error) {
                console.error("ERRO MYSQL NO listTeachers:", error);
                return res.render("adminFolder/adminCourse/adminRegisterCourse", { professors: [], message: 'Error loading professor data.' });
            }
            return res.render("adminFolder/adminCourse/adminRegisterCourse", { professors: professors });
        });
    });

    app.get('/adminListCourse', (req, res) => {
        const connection = app.config.dbConnection();
        adminCourseModel.listCourses(connection, (error, courses) => {
            connection.end();

            if (error) {
                return res.status(500).send("Database Error: Could not list courses.");
            }
            return res.render("adminFolder/adminCourse/adminListCourse", { courses: courses });
        });
    });

    app.post('/courses/register', (req, res) => {
        const courseData = req.body;
        const connection = app.config.dbConnection();
        const adminCourseModel = app.app.models.adminCourseModel;

        adminCourseModel.registerCourse(connection, courseData, (error, results) => {
            connection.end();
            if (error) {
                return res.redirect('/adminListCourse?error=insert');
            }
            return res.redirect('/adminListCourse');
        });
    });

    app.get('/course/delete/:id', (req, res) => {
        const connection = app.config.dbConnection();
        const adminCourseModel = app.app.models.adminCourseModel;
        const id = req.params.id;

        adminCourseModel.deleteCourse(connection, id, (error, result) => {
            connection.end();
            res.redirect('/adminListCourse');
        });
    });

    app.get('/course/edit/:id', (req, res) => {
        const connection = app.config.dbConnection();
        const adminCourseModel = app.app.models.adminCourseModel;
        const adminTeacherModel = app.app.models.adminTeacherModel;
        const id = req.params.id;

        adminCourseModel.getCourseById(connection, id, (err, resultCourse) => {
            adminTeacherModel.listTeachers(connection, (err2, professors) => {
                connection.end();
                res.render('adminFolder/adminCourse/adminEditCourse', { 
                    course: resultCourse[0], 
                    professors: professors 
                });
            });
        });
    });

    app.post('/course/update/:id', (req, res) => {
        const courseData = req.body;
        const id = req.params.id;
        const connection = app.config.dbConnection();
        const adminCourseModel = app.app.models.adminCourseModel;

        adminCourseModel.updateCourse(connection, courseData, id, (error, result) => {
            connection.end();
            res.redirect('/adminListCourse');
        });
    });

    app.get('/adminRegisterStudent', (req, res) => {
        return res.render("adminFolder/adminStudent/adminRegisterStudent");
    });

    app.post('/students/register', (req, res) => {
        const studentData = req.body;
        const connection = app.config.dbConnection();
        const adminStudentModel = app.app.models.adminStudentModel;

        adminStudentModel.registerStudent(connection, studentData, (error, results) => {
            connection.end();

            if (error) {
                let errorMessage = (error.code === 'ER_DUP_ENTRY')
                    ? "CPF or Email already registered."
                    : "Registration failed.";

                return res.render("adminFolder/adminStudent/adminRegisterStudent", { errorMessage });
            }

            return res.redirect('/adminListStudent');
        });
    });
    app.get('/adminListStudent', (req, res) => {
        const connection = app.config.dbConnection();
        const adminStudentModel = app.app.models.adminStudentModel;
        adminStudentModel.getListAlunos(connection, (error, results) => {
            connection.end();

            if (error) {
                return res.status(500).send("Database Error: Could not list students.");
            }
            return res.render("adminFolder/adminStudent/adminListStudent", { students: results });
        });
    });

    app.get('/student/delete/:id', (req, res) => {
        const connection = app.config.dbConnection();
        const adminStudentModel = app.app.models.adminStudentModel;
        const id = req.params.id;

        adminStudentModel.deleteStudent(connection, id, (error, result) => {
            connection.end();
            res.redirect('/adminListStudent');
        });
    });

    app.get('/adminRegisterTeacher', (req, res) => {
        return res.render("adminFolder/adminTeacher/adminRegisterTeacher");
    });


    app.post('/teachers/register', (req, res) => {
        const teacherData = req.body;
        const connection = app.config.dbConnection();
        const adminTeacherModel = app.app.models.adminTeacherModel;

        adminTeacherModel.registerTeacher(connection, teacherData, (error, results) => {
            connection.end();

            if (error) {
                console.log(error);
                let errorMessage = (error.code === 'ER_DUP_ENTRY')
                    ? "CPF or Email already registered."
                    : "Registration failed.";
                return res.render("adminFolder/adminTeacher/adminRegisterTeacher", { message: errorMessage });
            }
            return res.redirect('/adminHome');
        });
    });

    app.get('/student/enroll/:id', (req, res) => {
        const connection = app.config.dbConnection();
        const adminStudentModel = app.app.models.adminStudentModel;
        const adminCourseModel = app.app.models.adminCourseModel; 
        const id_student = req.params.id;

        adminStudentModel.getStudentById(connection, id_student, (err, studentResult) => {
            adminCourseModel.listCourses(connection, (err2, coursesResult) => {
                connection.end();
                res.render('adminFolder/adminStudent/adminEnrollStudent', { 
                    student: studentResult[0], 
                    courses: coursesResult 
                });
            });
        });
    });

    
    app.post('/student/enroll/save', (req, res) => {
        const enrollmentData = req.body; 
        const connection = app.config.dbConnection();
        const adminStudentModel = app.app.models.adminStudentModel;

        adminStudentModel.enrollStudentInCourse(connection, enrollmentData, (error, result) => {
            connection.end();
            if(error) {
                console.log(error);
                return res.redirect('/adminListStudent'); 
            }
            res.redirect('/adminListStudent');
        });
    });
}