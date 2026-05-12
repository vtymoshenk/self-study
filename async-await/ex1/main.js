console.log(window);
console.log(document);

window.onload= function(){
let input1= document.querySelector('.input1'); 
let but1= document.querySelector('.but1'); 

but1.addEventListener('click', async function(event){
    event.preventDefault();

    let userId = input1.value;

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const user = await response.json();

        console.log(user);

        document.body.innerHTML+=`
        <div>
        ${user.name} </br>
        ${user.email}</br>
        ${user.phone}
        </div>`
        
        
    } catch (error) {
        console.log(error);
    }
} 

)
}