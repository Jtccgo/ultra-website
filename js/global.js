 /*
The primary purpose of this script is to set/add elements to webpages that are basically universal to my website layout
with some exceptions, so that I don't have to constantly change stuff like the navigation bar.
*/
//Got to figure out a different way to set universal elements because
//professional standards this is kind of unorthodox
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Reuse the same config if this file initializes its own app instance,
// or import { auth } from "./auth.js" if both files are ES modules
const firebaseConfig = {
    apiKey: "AIzaSyD2uaUmbo7nejLUwztX2fmRvMvkVCkIihc",
    authDomain: "ultra-website-84a1b.firebaseapp.com",
    projectId: "ultra-website-84a1b",
    storageBucket: "ultra-website-84a1b.firebasestorage.app",
    messagingSenderId: "81801348384",
    appId: "1:818013483584:web:db130b8fb907c34e4d65a5",
    measurementId: "G-KXJBQPPCM8"
};
let logPath = "";
let defaultProfileImage = ""
let nestedLevel = 0;
document.addEventListener("DOMContentLoaded", () => {
    const navBar = document.getElementById('navbar');
    //HTML Injection Territory
    if(navBar) {//checks to see if navBar actually exists 
        const currentPath = window.location.pathname;
        console.log(currentPath);
        if(currentPath.includes('/gamehub-sites/')) {
            navBar.innerHTML =
            `  
            <div id = "heading-title" >The Ultimate Website</div>
            <nav class = "nav-links"><!--each of the links will have an image attached to them to make the site more intuitive-->
                <a href = "../index.html">Home<img src = "../sprites/Home Icon-20261026-120210-frame0.png"></a>
                <a href = "../html/converting.html">File Conversions<img src = "../sprites/File Icon-20261026-120218-frame0.png"></a>
                <a href = "../html/pixel-sandbox.html">Pixel Art Sandbox<img src = "../sprites/Sandbox-20261026-120200-frame0.png"></a>
                <a href = "../html/gamehub.html">Gamehub<img src = "../sprites/controller.png"></a>
                <a href = "../html/aboutme.html">About the Author<img src = "../sprites/Author-20261026-115625-frame0.png"></a>
                <a href = "../html/basicUtil.html">Basic Utilities</a>
                <a href = "../html/dashboard.html">Dashboard</a>
                <span id = "auth-display"><a href = "../html/signUp_login.html">Sign up or Log In</a><span>
            </nav> 
            `;
            nestedLevel = 1;
             defaultProfileImage = "../images/green-omega-symbol.png";
             logPath = "../html/signUp_logIn.html";
        } else if(currentPath.includes("index") || currentPath === "/"){
        
        navBar.innerHTML =`  
            <div id = "heading-title" >The Ultimate Website</div>
            <nav class = "nav-links"><!--each of the links will have an image attached to them to make the site more intuitive-->
                <a href = "index.html">Home<img src = "sprites/Home Icon-20261026-120210-frame0.png"></a>
                <a href = "html/converting.html">File Conversions<img src = "sprites/File Icon-20261026-120218-frame0.png"></a>
                <a href = "html/pixel-sandbox.html">Pixel Art Sandbox<img src = "sprites/Sandbox-20261026-120200-frame0.png"></a>
                <a href = "html/gamehub.html">Gamehub<img src = "sprites/controller.png"></a>
                <a href = "html/aboutme.html">About the Author<img src = "sprites/Author-20261026-115625-frame0.png"></a>
                <a href = "html/basicUtil.html">Basic Utilities</a>
                <a href = "html/dashboard.html">Dashboard</a>
                <span id = "auth-display"><a href = "html/signUp_login.html">Sign up or Log In</a><span>
            </nav>
            `;
            nestedLevel = 0;
             defaultProfileImage = "images/green-omega-symbol.png";
             logPath = "html/signUp_logIn.html";
        }else {
        navBar.innerHTML =
            `  
            <div id = "heading-title" >The Ultimate Website</div>
            <nav class = "nav-links"><!--each of the links will have an image attached to them to make the site more intuitive-->
                <a href = "../index.html">Home<img src = "../sprites/Home Icon-20261026-120210-frame0.png"></a>
                <a href = "../html/converting.html">File Conversions<img src = "../sprites/File Icon-20261026-120218-frame0.png"></a>
                <a href = "../html/pixel-sandbox.html">Pixel Art Sandbox<img src = "../sprites/Sandbox-20261026-120200-frame0.png"></a>
                <a href = "../html/gamehub.html">Gamehub<img src = "../sprites/controller.png"></a>
                <a href = "../html/aboutme.html">About the Author<img src = "../sprites/Author-20261026-115625-frame0.png"></a>
                <a href = "../html/basicUtil.html">Basic Utilities</a>
                <a href = "../html/dashboard.html">Dashboard</a>
                <span id = "auth-display"><a href = "../html/signUp_login.html">Sign up or Log In</a></span>

            </nav>
            `;
            nestedLevel = 1;
             defaultProfileImage = "../images/green-omega-symbol.png";
             logPath = "../html/signUp_logIn.html";
        }
    }
    //GAMEHUB TERRITORY
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const gameViewport = document.querySelector('.active-game-viewport');

    if(fullscreenBtn && gameViewport) {
        fullscreenBtn.addEventListener('click', () => {
            if(!document.fullscreenElement) {//sets up the interactions
                gameViewport.requestFullscreen().catch((err) => {
                    console.error(`Could not access fullscreen mod: ${err}`);
                });
                fullscreenBtn.textContent = "⛶ Exit Fullscreen";//might want to change the special symbol to the oppsoite instead of it being the same if possible
            } else {
                document.exitFullscreen();
                fullscreenBtn.textContent = "⛶ Fullscreeen"
            }
        });
        document.addEventListener('fullscreenchange', () => {//this is for if the user press esc
            if(!document.fullscreenElement) {
                fullscreenBtn.textContent = "⛶ Fullscreeen"
            }
        });
    }
    //LOADING SHADERS TERRITORY
    const background = document.querySelector('.glsl-canvas');
    //console.log(background);//simply to check whether or not it correctly grabs the webgl canvas

    //BACKGROUND BUTTONS TERRITORY
    const spookyBtn = document.getElementById('scary-bg-button');
    const lightBtn = document.getElementById('light-bg-button');
    const darkBtn = document.getElementById('dark-bg-button');//starry night
    const staticBtn = document.getElementById('static-bg-button');
    const natureBtn = document.getElementById('nature-bg-button');

    if(spookyBtn) spookyBtn.addEventListener('click', () => setBackground("spooky"));
    if(lightBtn) lightBtn.addEventListener('click', () =>setBackground('light'));
    if(darkBtn) darkBtn.addEventListener('click', () => setBackground('dark'));
    if(staticBtn) staticBtn.addEventListener('click', () => setBackground('static'));
    if(natureBtn) natureBtn.addEventListener('click', () => setBackground('nature'));
    authUI();
    setBackground('static');
}); 
function setBackground(strVal) {
    const background = document.querySelector('.glsl-canvas');
    let extra = "";
    //if(nestedLevel == 1) extra += "../"; 
    if(window.location.pathname.includes("/html") || window.location.pathname.includes("/gamehub-sites")) extra = "../";
    switch(strVal) {
        case 'spooky':
            loadGSLSCanvas(background, (extra+"shaders/background-spooky.frag"));
            break;
        case 'light':
            loadGSLSCanvas(background, (extra + "shaders/background-light.frag"));
            break;
        case 'dark':
            loadGSLSCanvas(background, (extra + "shaders/background-dark.frag"));
            break;
        case 'static':
            loadGSLSCanvas(background, (extra + "shaders/background-static.frag"));
            break;
        case 'nature':
            loadGSLSCanvas(background, (extra + "shaders/background-nature.frag"));
            break;
        default:
            break;
    }
} 
async function loadGSLSCanvas(canvas, path) {
        let shaderCode = "";
    if(canvas) {
        await fetch(path).then(response => {
            if(!response.ok) throw new Error(`ERROR GETTING SHADER: ${response.status}`);
            return response.text();//just the shader code
        }).then(code => {
            shaderCode = code;
            // console.log(shaderCode);for debugging
        }).catch(er => {
            console.error("ERROR IN SHADER: ", er);
            return;
        });
    } else return;
    const options = {
        fragmentString: shaderCode
    }
    const glslCanvas = new glsl.Canvas(canvas, options);
    //sign up / log in logic
}
function authUI() {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);

    const authDisplay = document.getElementById('auth-display');

    onAuthStateChanged(auth, (user) => {
        if(user) {//if user is sign in we can use the profile picture from whateer account they sign in with since google and maybe github share the pfp 
            authDisplay.innerHTML = `
            <img id = "profile-pic">
            <div id = "profile-dropdown" class = "hidden"><button type = "button" id = "signout">Sign Out</button></div>
            `;
            const signOutButton = document.getElementById("signout");
            const display = authDisplay.querySelector("img");
            const dropdown = document.getElementById("profile-dropdown");
            display.height = 30;
            display.width = 30;
            display.src = user.photoURL || defaultProfileImage;
            display.title = user.displayName || user.email || "Signed in";//should change this with css when hover so that its morea utomatic and bigger
            display.addEventListener("click", (e) => {
                e.stopPropagation();//so that way it doesn't make any unitended action
                dropdown.classList.toggle("hidden");
            });
            document.addEventListener("click", () => {
                dropdown.classList.add('hidden');
            });
            signOutButton.addEventListener("click", async () => {
                try {
                    await signOut(auth);
                } catch(error) {
                    console.log("SIGN OUT UNSUCCESSFUL: ", error)//why no message?
                } 
            });
        } else {
            authDisplay.innerHTML = `<a href = "${logPath}">Sign Up or Log In</a>`
        }
    });

}
