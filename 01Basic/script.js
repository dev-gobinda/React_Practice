let Number = document.getElementById("Number");
let Add = document.getElementById("add");
let Remove = document.getElementById("remove");

let initial =0;

function creeate(){
    initial += 1;
    Number.innerText =`Number is : ${initial}`

    console.log("check add : ",initial);

}

function sub(){
    initial -= 1;
Number.innerText =`Number is : ${initial}`

    console.log("check Sub : ",initial);
}



Add.addEventListener("click",add);
Remove.addEventListener("click",sub)
Number.innerText =`Number is : ${initial}`

// let res= add();
