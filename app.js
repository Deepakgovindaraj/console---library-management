const express = require('express');
const app = express();
const dbo = require('./db');
 const chalk = require('chalk');
const readline = require('readline');

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
function showoptions(){
    console.log();
    console.log(chalk.blue('1. Insert a book'));
    console.log(chalk.blue('2. Delete a book'));
    console.log(chalk.blue('3. Update a book'));
    console.log(chalk.blue('4. Display all books'));
    console.log(chalk.blue('5. Exit'));
    console.log(); 

    rl.question('Enter your choice : ', (choice) =>{
        switch(choice.trim()){
            case '1':
                insert();
                break;

            case '2':
                deletebooks();
                break;

            case '3':
                update();
                break;

            case '4':
                display();
                break;

            case '5':
                rl.close();
                console.log(chalk.green('Exited...!! ✅'));
                break;

                default:
                    console.log(chalk.red('Invalid choice ❌'));
                    console.log();
                    showoptions();
                    break;
        }
    })
}
async function insert(){
   const db = await dbo.getDB();
    const collection = await db.collection('books');

    rl.question('Enter the book name : ', async (bookname) =>{
        rl.question('Enter the book author : ',async (bookauthor) =>{
            const books = {NAME: bookname, AUTHOR: bookauthor};
       
    const result = await collection.insertOne(books);
    
    if(result){
        console.log(chalk.greenBright('Book inserted ✅'));
         showoptions();
    }
      })
    })
}

async function display(){
    const db = await dbo.getDB();
    const collection = await db.collection('books');
    const result = await collection.find().toArray();
    
    if(result.length===0){
        console.log(chalk.red('No Books in DB ❌'));
        showoptions();
    }
    else{
        console.log(chalk.greenBright("Displaying Books ✅"));
        result.forEach((result,index)=>{
            console.log();
            console.log(`${index + 1}. ` + chalk.bold(`NAME   :`)+ ` ${result.NAME}`);
            console.log(chalk.bold(`   AUTHOR :`)+ ` ${result.AUTHOR}`);
        })
        console.log();
        showoptions();
    }
}

async function deletebooks(){
   const db = await dbo.getDB();
   const collection = await db.collection('books')

   rl.question('Enter the book name to delete : ', async (bookname) =>{
    const book = {NAME: bookname};
    const result = await collection.deleteOne(book);
    if(result.deletedCount===0){
        console.log(chalk.red('No Book Found :('));
        showoptions();
        console.log();
    }else{
         console.log(chalk.greenBright('Book deleted ✅'));
        showoptions();

    }
})

}

async function update(){
    const db = await dbo.getDB();
    const collection = await db.collection('books')
    rl.question("Enter the book name to update : ", async (bookname) => {
        const book = {NAME : bookname};
        rl.question("Enter the author name : " , async (author) => {
        const authors = {AUTHOR : author};
    
        rl.question("Enter the New-Name of book : ", async (newname) => {
            rl.question("Enter the New-Author name : ", async (newauthor) => {
                const query = {NAME : bookname, AUTHOR: author};
            const updates = {$set : {NAME : newname , AUTHOR : newauthor}};
           
        
        const result =  await collection.updateOne(query, updates);
        
         if(result.modifiedCount>0){
            console.log(chalk.greenBright("Updated Successfully ✅"));
            showoptions();
        }
        else{
            console.log(chalk.red("Book not found ❌"));
            showoptions();
        }
            })
        })
        })
       
    })
}

showoptions();
