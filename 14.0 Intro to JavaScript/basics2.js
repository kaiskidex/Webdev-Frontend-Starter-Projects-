//### **Exercise 4 — Roll a dice until you roll a 6**

const number = 6;

let randomNumber = Math.floor(Math.random()* 6) + 1;

while (randomNumber != number) {
     console.log('Rolled:', randomNumber);
     randomNumber = Math.floor(Math.random()* 6) + 1;
    }
    console.log('Yey')


    