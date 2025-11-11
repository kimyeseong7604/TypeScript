let stdId = 1111;
let stdName = 'lee';
let age = 20;
let gender = 'male';
let course = 'Typescript';
let completed = true;

interface Student {
    id : number;
    name : string;
    age : number;
    gender : string;
    course : string;
    completed : boolean;
}

function getInfo(id : number) : Student
{
    return {
        id : id,
        name : stdName,
        age : age,
        gender : gender,
        course : course,
        completed : completed
    };
}
console.log(getInfo(1111));

// function Plus(a : number, b : number) : void{
//     return a + b;
// }