Microsoft Windows [Version 10.0.26200.9974]
(c) Microsoft Corporation. All rights reserved.

C:\Users\HP>mongosh
Current Mongosh Log ID: 6b001fbda51cb33e32b27dcc
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.1
Using MongoDB:          9.0.4
Using Mongosh:          2.14.1
mongosh 2.14.2 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-11-18T12:19:57.009+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------
# to show database
test> show dbs
EmployeeDB  40.00 KiB
admin       40.00 KiB
collegeDB   40.00 KiB
config      36.00 KiB
employees   52.00 KiB
firstDB     72.00 KiB
local       64.00 KiB
# to create database
test> use studentDB
switched to db studentDB
studentDB> show dbs
EmployeeDB  40.00 KiB
admin       40.00 KiB
collegeDB   40.00 KiB
config      36.00 KiB
employees   52.00 KiB
firstDB     72.00 KiB
local       64.00 KiB
# to create collection inside the database
studentDB> db.createCollection("students")
{ ok: 1 }
studentDB> show collections
students
# to insert the data in the collection
studentDB> db.students.insertMany([
| {RollNo:101, Name:"Shobhit", age:20, marks:99},
| {RollNo:102, Name:"Krati", age:19, marks:95},
| {RollNo:103, Name:"Kavi", age:21, marks:89},
| {RollNo:104, Name:"Kartika", age:18, marks:78},
| {RollNo:105, Name:"Mani", age:22, marks:69}])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b00210ea51cb33e32b27dcd'),
    '1': ObjectId('6b00210ea51cb33e32b27dce'),
    '2': ObjectId('6b00210ea51cb33e32b27dcf'),
    '3': ObjectId('6b00210ea51cb33e32b27dd0'),
    '4': ObjectId('6b00210ea51cb33e32b27dd1')
  }
}
# to display the data with a particular condition
studentDB> db.students.find({age:{$gt:20}})
[
  {
    _id: ObjectId('6b00210ea51cb33e32b27dcf'),
    RollNo: 103,
    Name: 'Kavi',
    age: 21,
    marks: 89
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dd1'),
    RollNo: 105,
    Name: 'Mani',
    age: 22,
    marks: 69
  }
]
# to update the details of the existing data
studentDB> db.students.updateOne(
| {RollNo:103},
| {$set: {age:22}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
# to display the data of the collection
studentDB> db.students.find()
[
  {
    _id: ObjectId('6b00210ea51cb33e32b27dcd'),
    RollNo: 101,
    Name: 'Shobhit',
    age: 20,
    marks: 99
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dce'),
    RollNo: 102,
    Name: 'Krati',
    age: 19,
    marks: 95
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dcf'),
    RollNo: 103,
    Name: 'Kavi',
    age: 22,
    marks: 89
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dd0'),
    RollNo: 104,
    Name: 'Kartika',
    age: 18,
    marks: 78
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dd1'),
    RollNo: 105,
    Name: 'Mani',
    age: 22,
    marks: 69
  }
]
# to delete the data with a condition
studentDB> db.students.deleteOne(
| {RollNo:104})
{ acknowledged: true, deletedCount: 1 }
studentDB> db.students.find()
[
  {
    _id: ObjectId('6b00210ea51cb33e32b27dcd'),
    RollNo: 101,
    Name: 'Shobhit',
    age: 20,
    marks: 99
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dce'),
    RollNo: 102,
    Name: 'Krati',
    age: 19,
    marks: 95
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dcf'),
    RollNo: 103,
    Name: 'Kavi',
    age: 22,
    marks: 89
  },
  {
    _id: ObjectId('6b00210ea51cb33e32b27dd1'),
    RollNo: 105,
    Name: 'Mani',
    age: 22,
    marks: 69
  }
]