const fs = require("fs");


let word=fs.readFileSync("abc.txt", "utf-8",);



  let words = word.length;

  fs.writeFile("output.txt",words.toString(), (err) => {
    
    console.log("Number of Wordsgit  written to output.txt");
  });

