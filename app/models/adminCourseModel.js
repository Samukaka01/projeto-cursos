module.exports = function(app) {
    this.listCourses = (connection, callback) => {
        const sql = `
            SELECT C.id_course, C.course_name, C.workload_hours, P.name AS professor_name, PR.specialization
            FROM Courses C
            JOIN Professors PR ON C.id_teacher_fk = PR.id_teacher 
            JOIN People P ON PR.id_teacher = P.id_people 
            ORDER BY C.course_name`;
        connection.query(sql, callback);
    };

    this.getCourseById = (connection, id, callback) => {
        connection.query('SELECT * FROM Courses WHERE id_course = ?', id, callback);
    }

    this.registerCourse = (connection, courseData, callback) => {
        connection.query('INSERT INTO courses SET ?', courseData, callback);
    };

    this.updateCourse = (connection, courseData, id, callback) => {
        connection.query('UPDATE Courses SET ? WHERE id_course = ?', [courseData, id], callback);
    };

    this.deleteCourse = (connection, id, callback) => {
        connection.query('DELETE FROM Courses WHERE id_course = ?', id, callback);
    };

    return this;
}