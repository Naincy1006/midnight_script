const usernameBtn=document.getElementById("username-btn");
const searchBtn=document.getElementById("search-btn");
const heroLine=document.getElementById("heroLine");
const profileCard=document.getElementById("profile-card");
const pfp=document.getElementById("pfp");
const displayName=document.getElementById("display-name");
const bioData=document.getElementById("bio");
const locationData=document.getElementById("location");
const company=document.getElementById("company");
const githubLink=document.getElementById("github-link");
const repos=document.getElementById("stat-repos");
const followers=document.getElementById("stat-followers");
const following=document.getElementById("stat-following");
function setHero(message, isError=false){
    heroLine.textContent=message;
    heroLine.style.color=isError ? "#ff002f" : "#a148bf";

}
usernameBtn.addEventListener("keydown",(Event)=>{
    if(Event.key==="Enter"){
        searchBtn.click();
    }
});
function renderProfile(user){
    pfp.src=user.avatar_url;
    pfp.alt=`${user.login} pfp`;
    displayName.textContent=user.name || user.login.toUpperCase();
    githubLink.textContent=`@${user.login}`;
    bioData.textContent=user.bio || "No bio listed.";
    locationData.textContent=user.location ? `LOCATION: ${user.location}` : "LOCATION: UNKNOWN";
    company.textContent=user.company ? `ORG: ${user.company}` : "COMPANY: NONE";
    githubLink.href=user.html_url;
    repos.textContent=user.public_repos.toLocaleString();
    followers.textContent=user.followers.toLocaleString();
    following.textContent=user.following.toLocaleString();
    profileCard.classList.remove("is-hidden");
    console.log(profileCard);
console.log(profileCard.classList);
}
async function searchUser() {
    let searchTerm = usernameBtn.value.trim();
    if (searchTerm === "") {
        setHero("ENTER A USERNAME", true);
        return;
    }
    setHero("SCANNING GITHUB DATABASE...");
    profileCard.classList.add("is-hidden");
    let response = await fetch(
        `https://api.github.com/users/${searchTerm}`
    );
    if (!response.ok) {
        setHero("ERROR: USER NOT FOUND", true);
        return;
    }
    let data = await response.json();
    renderProfile(data);
    setHero("PROFILE FOUND SUCCESSFULLY");
}
searchBtn.addEventListener("click", searchUser);


