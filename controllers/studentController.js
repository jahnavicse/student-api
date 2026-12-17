
const students = require("../data/students");

// 1. GET - Get all students
exports.getStudents = (req, res) => {
    res.status(200).json(students);
};

// 2. GET - Get student by ID
exports.getStudentById = (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
};

// 3. POST - Add new student
exports.addStudent = (req, res) => {

    const { name, course, marks } = req.body;

    if (!name || !course || marks === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        course,
        marks
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
};

// 4. PUT - Update student
exports.updateStudent = (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, course, marks } = req.body;

    if (name !== undefined) student.name = name;
    if (course !== undefined) student.course = course;
    if (marks !== undefined) student.marks = marks;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
};

// 5. DELETE - Delete student
exports.deleteStudent = (req, res) => {

    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
};
