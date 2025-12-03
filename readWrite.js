const fs = require('fs')
// création du ficher (write)
fs.writeFile("welcome.txt", "Hello Node", (err) => {
   err? console.log(err):console.log("File created!")
});
//lecture du fichier (read)
fs.readFile("./welcome.txt","utf-8", (err, data) => {
    err? console.log(err): console.log(data)
})
