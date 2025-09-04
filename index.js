const express = require('express')
const app = express ()
const port = 3003

const data = {
    "video_games": [
        {id:201, title: "The Witcher: Wild Hunt", platform:"PC, PlayStation, Xbox", genre:"RPG", release_year:"2015", quantity:"250", publisher:"CD Projekt Red"},
        {id:202, title: "Grand Theft Auto V", platform:"PC, PlayStation, Xbox", genre:"Action-Adventure", release_year:"2013", quantity:"300", publisher:"Rockstar Games"},
        {id:203, title: "Minecraft", platform:"Multi-platform", genre:"Sandbox", release_year:"2011", quantity:"500", publisher:"Mojang Studios"},
        {id:204, title: "Red Redemption 2", platform:"PC, PlayStation, Xbox", genre:"Action-Adventure", release_year:"2018", quantity:"180", publisher:"Rockstar Games"},
        {id:205, title: "The Legend of Zelda: Breath of the Wild", platform:"Nintendo Switch", genre:"Action-Adventure", release_year:"2017", quantity:"220", publisher:"Nintendo"},
        {id:206, title: "Cyberpunk 2077", platform:"PC, PlayStation, Xbox", genre:"RPG", release_year:"2020", quantity:"150", publisher:"CD Projekt"},
        {id:207, title: "Elden Ring", platform:"PC, PlayStation, Xbox", genre:"Action RPG", release_year:"2022", quantity:"190", publisher:"CD Projekt"},
        {id:208, title: "Stardew Valley", platform:"Multi-platform", genre:"Simulation RPG", release_year:"2016", quantity:"280", publisher:"ConcernedApe"},
        {id:209, title: "Animal Crossing: New Horizons", platform:"Nintendo Switch", genre:"Simulation", release_year:"2020", quantity:"175", publisher:"Nintendo"},
    ],
    "developer": [
        {name:"Lovely Rose G. Ape"}
    ]
}

app.use(express.json());

app.get('/api/developer',(req,res)=>{
    res.status(200).json(data.developer)
})

app.get('/api/video_games',(req,res)=>{
    res.status(200).json(data.video_games)
})

app.get('/api/video_games/most-released',(req,res)=>{
    const filter= data.video_games.filter(f=>f.quantity>"200")
    res.status(200).json(filter)
});

app.get('/api/video_games/:id',(req,res)=>{
    const id=req.params.id
    const index=data.video_games.findIndex(i=>i.id==id)
    console.log(index);
    res.status(200).json(data.video_games[index])
})

app.post('/api/video_games/add',(req,res)=>{
    const newvideogames = req.body
    data.video_games=[data.video_games,newvideogames]
    res.status(200).json({message: "new video games added!"})
})

app.put('/api/video_games/:id',(req,res)=>{
    const id=req.params.id
    const updatevideogames = req.body
    const index = data.video_games.findIndex(i=> i.id===id)
    if (index === -1) {
        return res.status(404).json({message:"not found"})
    }

    data.video_games[index].title=updatevideogames.title;
    data.video_games[index].platform=updatevideogames.platform;
    data.video_games[index].genre=updatevideogames.genre;
    data.video_games[index].release_year=updatevideogames.release_year;
    data.video_games[index].quantity=updatevideogames.quantity;
    data.video_games[index].publisher=updatevideogames.publisher;

    res.status(200).json({message:"video games updated successfully!"})


})

app.delete('/api/video_games/:id',(req,res)=>{
    const id=req.params.id
    const index = data.video_games.findIndex(i=> i.id===id)
    if (index === -1) {
        return res.status(404).json({message:"not found"})
    }

   data.video_games.splice(index,1)
    res.status(200).json({message:"video games deleted successfully!"})


})

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
})