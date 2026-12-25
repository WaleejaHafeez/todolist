const input = document.querySelector("#input")
const btn = document.querySelector("#btn");
const list = document.querySelector("#todoli")

btn.addEventListener("click", ()=>{
    const val = input.value;
    if(val == ""){
        alert ("Enter Some Task");
    }
    else{
        let newli = document.createElement("li");
        let delbtn = document.createElement("button");
        let donbtn = document.createElement("button");
        let divbox = document.createElement("div");
    
        delbtn.textContent = "DELETE";
        donbtn.textContent = "DONE";
        editbtn.textContent = "EDIT";
        delbtn.style.width = "6rem"
        delbtn.style.height = "2rem"
        donbtn.style.width = "6rem"
        donbtn.style.height = "2rem"
         editbtn.style.width = "6rem"
        editbtn.style.height = "2rem"


        newli.textContent = val
        divbox.append(delbtn,donbtn,editbtn);
        newli.append(divbox);
        list.append(newli);

        delbtn.addEventListener("click", ()=>{
            newli.remove();

        })
        donbtn.addEventListener("click", ()=>{
            newli.style.textDecoration= "underline";
        })

      
        input.value = "";
    }
})