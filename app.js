var stdId = 1111;
var stdName = 'lee';
var age = 20;
var gender = 'male';
var course = 'Typescript';
var completed = true;
function getInfo(id) {
    return {
        id: id,
        name: stdName,
        age: age,
        gender: gender,
        course: course,
        completed: completed
    };
}
console.log(getInfo(1111));
// function Plus(a : number, b : number) : void{
//     return a + b;
// }
