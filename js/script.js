// telephone only number regex
const telnum = document.getElementById("telnumber")
telnum.addEventListener("input", (e)=>{
    e.target.value = e.target.value.replace(/[^0-9]/g, "")
})

// submit form
const submitform = document.getElementById("submitform");
submitform.addEventListener("submit", (e)=>{
    e.preventDefault()

})