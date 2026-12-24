console.log("Hellow Javascript!!")

// let value1 = 100
// value1 = 200

const value1 = 500
const value2 = 50



// totalChild = ? (age jodi 10 er niche hoi)
// totalTeen = ? (age jodi 10 er shoman othoba upore hoy and 18 er niche)
// totalAdult = ? (17 ber upore geley hobe)

const ages = [10, 20, 25, 8, 45, 66, 9, 11, 100, 65, 23, 17, 16, 5, 31]
const totalValues = ages.length
// ages-1 = 10 (teen)
// ages-2 = 20 (adult)
// ages-4 = 8 (child)

let totalChild = 0
let totalTeen = 0
let totalAdult = 0

for (let i = 0; i < ages.length; i++) {
    if (ages[i] < 10) {
        console.log("ages-" + (i + 1) + " = " + ages[i] + " (child)")
    } else if (ages[i] >= 10 && ages[i] < 18) {
        console.log("ages-" + (i + 1) + " = " + ages[i] + " (teen)")
    } else {
        console.log("ages-" + (i + 1) + " = " + ages[i] + " (adult)")
    }
}

// for(let i = 0; i<ages.length; i++){
//     if(ages[i]<10){
//         totalChild++
//     }else if(ages[i]>=10 && ages[i]<18){
//         totalTeen++
//     }else{
//         totalAdult++
//     }
// }

console.log(totalChild)
console.log(totalTeen)
console.log(totalAdult)


console.log("The 5th index number value is: " + ages[5])


const student = {
    name: "Student A",
    id: 65465465,
    department: "CSE",
    address: {
        vill: "Barishal",
        district: "Khulna"
    },
    courses: ["A", "B", "c"]
}

console.log(student.courses);

const students = [
    { name: "Student A", id: 45646 },
    { name: "Student B", id: 6894 }
]

console.log(students[1].id)