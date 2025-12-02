module.exports = (app) =>{
    app.get('/courses', (req, res)=>{
        res.render("coursesFolder/courses");
    });
}