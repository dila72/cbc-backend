import Student from "../models/student.js"; //default imports

export function getStudents(req, res) {
    //read and get all the students information from the database
     
    Student.find().then((students)=> {
        res.json({
             students
        });
    })
    .catch((err) => {
        console.log("Error fetching data", err);
    });
}

export function createStudents (req, res) {

    if(req.user == null){
        res.status(401).json({
            message : "please login and try again"
        })
        return
    }

    if(req.user.role != "admin"){
        res.status(403).json({
            message : "you must be an admin to create"
        })
        return
    }

    const student = new Student({
        name: req.body.name,
        age: req.body.age,
        city: req.body.city
    });

    student.save().then(() => {
       
        res.json({
            message: "Student data saved successfully"
        });
    }).catch(() => {
        
        res.json({
            message: "Error saving student data"
        });
    });
}

