module.exports = function(app) {
    this.listTeachers = (connection, callback) => {
        const sql = `
            SELECT 
                P.name, 
                PR.id_teacher,
                PR.specialization
            FROM 
                People P 
            JOIN 
                Professors PR ON P.id_people = PR.id_teacher 
            ORDER BY P.name
        `;
        connection.query(sql, callback);
    };

    this.registerTeacher = (connection, teacherData, callback) => {
        const peopleData = {
            name: teacherData.name,
            cpf: teacherData.cpf,
            email: teacherData.email,
            password: teacherData.password
        };

        const sqlPeople = 'INSERT INTO People SET ?';
        connection.query(sqlPeople, peopleData, (error, results) => {
            if (error) {
                return callback(error, null);
            }

            const newId = results.insertId;
            const professorData = {
                id_teacher: newId,
                specialization: teacherData.specialization
            };

            const sqlProfessor = 'INSERT INTO Professors SET ?';
            connection.query(sqlProfessor, professorData, callback);
        });
    };
    
    return this;
}