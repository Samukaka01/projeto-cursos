module.exports = (app) => {
    app.get('/student', (req, res) => {
        res.render("studentsFolder/student");
    });
};
