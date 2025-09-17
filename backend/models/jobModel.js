const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, required: true }, // e.g., Full-time, Part-time, Contract
  description: { type: String, required: true },
  company: {
    name: { type: String, required: true },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
  },
  location: { type: String, required: true }, // e.g., City, State, or Remote
  salary: { type: Number, required: true }, // e.g., Annual or hourly salary
  postedDate: { type: Date, default: Date.now }, // Date the job was posted
});

//add  virtual field id
jobSchema.set("toJSON", {  //tells Mongoose how to format the document when it's converted to json
  virtuals: true, //includes virtual properties in the json output
  transform: (doc, ret) => { //modifies Json output to mongoose document and returns plain js object
    ret.id = ret._id; // adds new field id to the json output, copying the value from mongoDB
    return ret; //returns modified object
  },
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
