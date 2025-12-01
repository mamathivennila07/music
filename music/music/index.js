let sub=document.getElementById("sub");
let ins=document.getElementById("ins");
let pass=document.getElementById("pass");
sub.addEventListener("click",function(){

    let his=document.getElementById("his");
    if(ins.value=="" || pass.value==""){
        his.innerText="Please fill all the details";
        his.style.color="red";
        return;
    }   
    else{
his.innerText="Login Successful";
    his.style.color="green";

    }
    
});
let ky=document.getElementById("ky");
let nat=document.getElementById("nat");
nat.addEventListener("click",function(){
    ky.classList.remove("d-none");
    ky.classList.add("d-block");
});
ky.addEventListener("click",function(){
    ky.classList.remove("d-block");
    ky.classList.add("d-none");
}
);

let aat=document.getElementById("aat");
let bat=document.getElementById("bat");
let cat=document.getElementById("cat");
let dat=document.getElementById("dat");
let eat=document.getElementById("eat");
aat.addEventListener("click",function(){
    ka.classList.remove("d-none");
    ka.classList.add("d-block");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
    ke.classList.add("d-none");
});
bat.addEventListener("click",function(){
    kb.classList.remove("d-none");
    kb.classList.add("d-block");
    ka.classList.add("d-none");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
    ke.classList.add("d-none");
}
);

cat.addEventListener("click",function(){
    kc.classList.remove("d-none");
    kc.classList.add("d-block");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
    kd.classList.add("d-none");
    ke.classList.add("d-none");
}

);
dat.addEventListener("click",function(){
    kd.classList.remove("d-none");
    kd.classList.add("d-block");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    ke.classList.add("d-none");
}

);
eat.addEventListener("click",function(){
    ke.classList.remove("d-none");
    ke.classList.add("d-block");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
}
);
ka.addEventListener("click",function(){
    ka.classList.remove("d-block");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
    ke.classList.add("d-none");
}   
);
kb.addEventListener("click",function(){
    kb.classList.remove("d-block");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
    ke.classList.add("d-none");
}   
);  
kc.addEventListener("click",function(){
    kc.classList.remove("d-block");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
    ke.classList.add("d-none");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
}


);
kd.addEventListener("click",function(){
    kd.classList.remove("d-block");
    kd.classList.add("d-none");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    ke.classList.add("d-none");
}   
);
ke.addEventListener("click",function(){
    ke.classList.remove("d-block");
    ke.classList.add("d-none");
    ka.classList.add("d-none");
    kb.classList.add("d-none");
    kc.classList.add("d-none");
    kd.classList.add("d-none");
}   
);





    
