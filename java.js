const keys = document.querySelectorAll(".key");
document.addEventListener("keydown", (e) => {
    keys.forEach(key => {
        if (key.dataset.key === e.key) {
            key.classList.add("active");
        }
    });
});
document.addEventListener("keyup",(e)=>{
    keys.forEach(key =>{
        if(key.dataset.key===e.key){
            key.classList.remove("active");
        }
    })
})

