const fs = require("fs");
const path = require("path");

const notesFilePath  = path.join(__dirname, "notes.json");
fs.readFile(notesFilePath ,'utf8', (err,data)=>{
    if(err){
        console.log(err);
        return;
    }
    const notes = JSON.parse(data);
    const operation = process.argv[2];
    const title = process.argv[3];
    const content = process.argv[4];

    switch(operation){
        case "add" : {
            if(title && content){
                const note ={
                    "id" : Date.now(),
                    "title" : title ,
                    "content": content 
                    }
                    notes.push(note);

                    fs.writeFile(notesFilePath , JSON.stringify(notes,null,2) ,(err)=>{
                    if(err){
                        console.log(err)
                        return;
                    }
                    console.log("Message Saved Succesfuly!")
                    
                })
            }
            else{
                console.log("Title or Content is missing !")
            }
            break;  
        }

        case "list":{
            if(notes.length != 0){
                for(let i = 0; i<notes.length ; i++){
                    console.log(`ID: ${notes[i].id}`);
                    console.log(`Title: ${notes[i].title}`);
                    console.log(`Content: ${notes[i].content}`);
                    console.log("------------------------");
                }
            }
            else{
                console.log("No Notes Found!")
            }
            break;
        }

        case "delete" :{
            const Id = Number(process.argv[3]);
            const noteIndex = notes.findIndex(note => note.id === Id);
            if(noteIndex != -1){
                notes.splice(noteIndex , 1)
                fs.writeFile(notesFilePath , JSON.stringify(notes , null ,2) ,(err)=>{
                if(err){
                    console.log(err);
                    return;
                }
                else{
                    console.log("Note deleted successfully");
                }

            })
            }
            else{
                console.log("This Note does not exist!");
            }
            break;
        }
        default:
            console.log("Invalid operation. Use add, list, or delete.");    
    }

});


