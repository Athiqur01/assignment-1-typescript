
function filterEvenNumbers (numbersArray: number[]): number[]{
    let evenNum:number[]=[]
    numbersArray.forEach(num=>{
        if((num/2)%1===0){
          evenNum.push(num)
        }
    })

    return evenNum
}





function reverseString(str: string): string{
const reverseString= str.split("").reverse().join("")
return reverseString
}




type StringOrNumber= string | number
function checkType(input: StringOrNumber): StringOrNumber{
    if( typeof input === "string"){
        return "String"
    }
    else {
        return "Number"
    }
    
}




const getProperty=<T, X extends keyof T>(obj: T, key: X ) =>{
    return obj[key]  
}




interface Book {
    title: string,
    author: string,
    publishedYear:number
}

const toggleReadStatus=(book: Book)=>{
    return {...book,
        isRead: true
    }
}



class Person{
    name: string
    age: number
    constructor(
         name: string,
         age: number,
    ){
        this.name= name
        this.age= age
    }
}

class Student extends Person{
    grade: string
    constructor(
        name: string,
        age: number,
        grade: string
    ){
        super(name, age)
        this.grade= grade
    }
    getDetails(): string{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}


function getIntersection (arr1: number[], arr2: number[]){
    const intersection:number[]= []
    arr1.forEach(elem=>{
        if(arr2.includes(elem)){
         intersection.push(elem)
        }
    })
    return intersection
}

