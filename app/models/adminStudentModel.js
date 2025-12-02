module.exports = function(app) {
    this.getListAlunos = (connection, callback)=> {
        const sql = `
            SELECT 
                P.name, 
                P.email, 
                P.cpf, 
                S.id_student,
                GROUP_CONCAT(C.course_name SEPARATOR ', ') AS courses_names
            FROM 
                People P 
            JOIN 
                Students S ON P.id_people = S.id_student
            LEFT JOIN 
                registration R ON S.id_student = R.id_student_fk
            LEFT JOIN 
                Courses C ON R.id_course_fk = C.id_course
            GROUP BY 
                S.id_student, P.name, P.email, P.cpf
        `;
        connection.query(sql, callback);
    };
    
    this.registerStudent = (connection, studentData, callback) => {
        const sqlPeople = 'INSERT INTO People SET ?';
        connection.query(sqlPeople, studentData, (error, results) => {
            if (error) return callback(error, null); 
            const newPersonId = results.insertId;
            const sqlStudents = 'INSERT INTO Students (id_student) VALUES (?)';
            connection.query(sqlStudents, [newPersonId], callback); 
        });
    };

    this.deleteStudent = (connection, id, callback) => {
        connection.query('DELETE FROM Students WHERE id_student = ?', id, (err, result) => {
            if(err) return callback(err);
            connection.query('DELETE FROM People WHERE id_people = ?', id, callback);
        });
    };
    
    this.getStudentById = (connection, id, callback) => {
        const sql = 'SELECT P.name, S.id_student FROM People P JOIN Students S ON P.id_people = S.id_student WHERE S.id_student = ?';
        connection.query(sql, id, callback);
    };
    
    this.enrollStudentInCourse = (connection, enrollmentData, callback) => {
        connection.query('INSERT INTO registration SET ?', enrollmentData, callback);
    };

    return this;
}