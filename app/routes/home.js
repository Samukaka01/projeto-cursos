module.exports = (app) =>{
    app.get('/', (req, res)=>{
        res.render("homeFolder/home");
    });
}