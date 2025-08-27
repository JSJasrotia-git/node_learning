//try callback and functions
let c = ["apple", "banana"]
const getfruits = () => {
    setTimeout(()=>{
        c.forEach(data=>{
            console.log(data)
        })
    },5000);
}

const pushfruit = (fruit, callback) => {
    setTimeout(()=>{
        c.push(fruit)
        callback()
    },5000)
}

const postfruits = fruit => {
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            c.push(fruit)
            let err = true
            if(!err){
                resolve()
            }
            else{
             reject("something went wrong")
            }
        },2000)
    })
    
}

postfruits("Kiwi").then(getfruits).catch(err => {console.log(err)})
