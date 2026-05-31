/* let employee = {
    name : "lakshmana",
    age : 35,
    salary : 50000,
    job : "Engineer",
    getDetails : function() : string{
        return (`Name : ${this.name} Age : ${this.age} Salary : ${this.salary} Job : ${this.job}`);
    }
}
console.log(typeof employee);
console.log(employee.name, employee.age, employee.salary, employee.job);
console.log(employee.getDetails());
console.log("********* using double quote *********");
console.log(employee['name'], employee['age'], employee['salary'], employee['job']);
console.log(employee["getDetails"]());
employee["age"] = 40;
console.log(employee.age) */
/* let student :{
    name : string,
    age : number,
    grade : string,
    getSummary : () =>string
}
student = {
    name : "Lakshmana",
    age : 15,
    grade : 'A',
    getSummary : function(){
        return (`Name : ${this.name} Age : ${this.age} Grade : ${this.grade}`)
    }
}
console.log(student.getSummary()); */

type Product ={
    name : String,
    price : number,
    getInfo : () => string
};

let book1:Product={
    name : "Java",
    price : 200,
    getInfo:function(){
        return `Name ${this.name} and price : ${this.price}`
    }
}

let book2:Product={
    name : "Pyhton",
    price : 250,
    getInfo:function(){
        return `Name ${this.name} and price : ${this.price}`
    }
}
console.log(book1.getInfo());
console.log(book2.getInfo())