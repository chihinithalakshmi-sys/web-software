const students = [
 {rollno:1,name:"Chihinitha", department:"ECE", cgpa:9.3, mobile:"8978594651"},
 {rollno:2,name:"Sravani", department:"AIDS", cgpa:8.3, mobile:"8876543211"},
 {rollno:3,name:"Jannu", department:"CSE", cgpa:8.9, mobile:"9765543212"},
 {rollno:4,name:"Harika", department:"AIML", cgpa:8.1, mobile:"9964543213"},
 {rollno:5,name:"Bhargav", department:"MECH", cgpa:8.2, mobile:"8901543214"},
 {rollno:6,name:"Meenu", department:"CSE", cgpa:8.8, mobile:"9966409799"},
 {rollno:7,name:"Bharath", department:"CSE", cgpa:8.1, mobile:"7893348443"},
 {rollno:8,name:"Rohi", department:"IT", cgpa:8.1, mobile:"9876543217"},
 {rollno:9,name:"Sravas", department:"EEE", cgpa:8.1, mobile:"7281097949"},
 {rollno:10,name:"Jai", department:"ECE", cgpa:8.2, mobile:"6341909729"}
];

let table = document.getElementById("studentTable");

students.forEach(function(student){
    let row = table.insertRow();
    row.insertCell(0).innerHTML = student.rollno;
    row.insertCell(1).innerHTML = student.name;
    row.insertCell(2).innerHTML = student.department;
    row.insertCell(3).innerHTML = student.cgpa;
    row.insertCell(4).innerHTML = student.mobile;
});