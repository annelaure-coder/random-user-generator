const btn=document.getElementById("generate")
const avatar=document.getElementById("avatar")
const name=document.getElementById("name")
const country=document.getElementById("country")

btn.addEventListener("click",generateUser);

async function generateUser (){
    const res=await fetch("https://randomuser.me/api/");
    const data=await res.json();
    const user=data.results[0];

    avatar.src=user.picture.large;
    name.textContent=`${user.name.first} ${user.name.last}`;
    country.textContent=`Country: ${user.location.country}`;

   
}
generateUser();