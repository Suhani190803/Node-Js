const fs = require('fs');

// Sync call
// fs.writeFileSync("./test.txt","Hello Suhani"); 


//Async call
// fs.writeFile("./test.txt","Hello World Async" , (err)=>{});

// const result = fs.readFileSync("./contact.txt" , "utf-8");
// console.log(result);

// fs.readFile("./contact.txt" , "utf-8",(err,result) =>{
//     if(err){
//         console.log("Error",err);
        
//     }else{
//         console.log(result);
//     }
// })


// fs.appendFileSync("./test.txt",new Date().getDate().toLocaleString())
// fs.appendFileSync("./test.txt",`${Date.now()} Hey there !\n`)
// fs.cpSync('./test.txt' ,'./copy.txt');

// fs.unlinkSync("./copy.txt")

// console.log(fs.statSync("./test.txt"));

// fs.writeFileSync("./app.txt","Hello guys..!")
// fs.writeFile("./tmt.txt","Hello guys..!",(error)=>{})

//  const result = fs.readFileSync("./app.txt","utf-8");
//  console.log(result);

// fs.readFile("./app.txt","utf-8",(err,result)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log(result);
        
//     }
// })
fs.unlinkSync("./tmt.txt");
 


