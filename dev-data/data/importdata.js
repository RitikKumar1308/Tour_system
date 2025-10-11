const fs = require('fs');
const tourModel= require('./../../model/toursModel');
const userModel = require('./../../model/userModel');
const reviewModel = require('./../../model/reviewModel');



const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config({path:"./config.env"})

const DB =process.env.DATABASE.replace("<PASSWORD>",process.env.DATABASE_PASSWORD);
mongoose.connect(DB,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
    // useCreateIndex:true,
    // useFindAndModify:false
})
.then((con)=>{
    console.log("Db is connected Successfully");
    // console.log(con.connections);
})


// const insertdata = async()=>{
//     console.log("here is in inserted data");
//     const readable=fs.createReadStream(`${__dirname}/tours.json`,'utf-8');
//     readable.on("data",async(chunk)=>{
//         const data=JSON.parse(chunk);
//         const all=await tourModel.create(data);
//         console.log(all);
//         process.exit();
//     });
// }
// const deletedata=async()=>{
//     console.log("deleting data....");
//     await tourModel.deleteMany();
//     console.log("data is deleted");
//     process.exit();
// }
// console.log(process.argv);
// if(process.argv[2]==="--deleteMany"){
//     console.log("deleting data....");   
//     deletedata();
// }
// else{
//     insertdata()
// }
const tours = JSON.parse(fs.readFileSync(`${__dirname}/tours.json`, 'utf-8'));
const users = JSON.parse(fs.readFileSync(`${__dirname}/users.json`, 'utf-8'));
const reviews = JSON.parse(
  fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8')
);

// IMPORT DATA INTO DB
const importData = async () => {
  try {
    // await tourModel.create(tours);
    await userModel.create(users, { validateBeforeSave: false });
    // await reviewModel.create(reviews);
    console.log('Data successfully loaded!');
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

// DELETE ALL DATA FROM DB
const deleteData = async () => {
  try {
    // await tourModel.deleteMany();
    await userModel.deleteMany();
    // await reviewModel.deleteMany();
    console.log('Data successfully deleted!');
  } catch (err) {
    console.log(err);
  }
  process.exit();
};

if (process.argv[2] === '--import') {
  importData();
} else if (process.argv[2] === '--delete') {
  deleteData();
}

