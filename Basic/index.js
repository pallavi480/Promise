// A Promise in JavaScript is an object representing the eventual completion or failure of an asynchronous operation and its resulting value.

// It acts as a placeholder for a value that will be available in the future. 

// States of a Promise:

// Pending: The initial state; the operation has not yet completed.

// Fulfilled (Resolved): The operation completed successfully, and the promise now holds a resulting value.

// Rejected: The operation failed, and the promise now holds an error object.


// let Promise = new Promise (function( res,rej){

//                            if (5==3){
//                           res ("success")
                            
//                            }else{
//                             rej ("failed")
//                            }

// });

// console.log(promise)


// let data = false;

// let promise = new Promise (function(res,rej){

//                     //    data = true;
//                        if (data){
//                         res("pallavi")
//                        }else{
//                         rej("gayaki")
//                        }
//        });

//     //    then catch 

//     promise.then(function(res){

//         console.log ("result is", res)
//     })

//      promise.catch (function(err){
//         console.log(err)
//      })

//        console.log (promise)


let input = document.querySelector("input")

let img = document.querySelector("img")


let password = 123456;

function checkfun(){

    let x = input.value;

    let promise = new Promise(function(res,rej) {

        if(password==x){
            res("password match")
        }else{
            rej("password wrong")
        }
        
    })

    promise.then(function(res){
        // console.log(res)
        img.src = "https://media.tenor.com/QQNtnfVCfvUAAAAM/baby-scream-yeah.gif"
    })

    promise.catch(function(err){

    //    console.log(err)

      img.src = "https://media.tenor.com/TIP5yqGMq0YAAAAM/cat-no.gif"

    })

}


   function Delayfun(){
    setTimeout (checkfun,2000);
   }