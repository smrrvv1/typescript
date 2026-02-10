interface Student = {
    id: number;
    name: string;
    age: number;
    grades: number[];
    hobby?: string;
};

const students: Student[] = [
    { id: 1, name: "самира", age: 16, grades: [85, 90, 100], hobby: "рисование" },
    { id: 2, name: "камила", age: 17, grades: [85, 80, 90, 100] },
    { id: 3, name: "полина", age: 17, grades: [85, 100, 95], hobby: "аниме" },
    { id: 4, name: "элина", age: 17, grades: [85, 95, 80, 85] },
    { id: 5, name: "тигра", age: 3, grades: [100, 95, 95] }
];

const addStudent = (newStudent: Student) => {
    const checkId = students.find(s => s.id === newStudent.id);
    
    if (checkId) {
        console.log("такой id уже существует");
    } else {
        students.push(newStudent);
        console.log("студент успешно добавлен");
    }
};

const findTopStudent = (allStudents: Student[]): Student => {
    let top = allStudents[0];
    
    for (let i = 1; i < allStudents.length; i++) {
        if (allStudents[i].grades.length > top.grades.length) {
            top = allStudents[i];
        }
    }
    return top;
};

const updateStudentHobby = (id: number, newHobby: string) => {
    const found = students.find(s => s.id === id);
    
    if (found) {
        found.hobby = newHobby;
        console.log("хобби студента " + found.name + " обновлено");
    } else {
        console.log("студент не найден");
    }
};

console.log("проверка функций");

addStudent({ id: 6, name: "амир", age: 18, grades: [90, 80], hobby: "музыка" });

addStudent({ id: 2, name: "камила", age: 20, grades: [100] });

const best = findTopStudent(students);
console.log("больше всего оценок у студента: " + best.name);

updateStudentHobby(4, "гитара");
updateStudentHobby(10, "спорт"); 

console.log("студенты:");

console.log(students);
