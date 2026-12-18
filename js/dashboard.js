//Dashboard event listeners
let buttonToggled = false;
document.addEventListener("DOMContentLoaded", () => {
    //Muuri dashboard
    const dbWidgets = new Muuri('.grid', {dragEnabled: true});
    
    const dashboard = document.getElementById("center-content");
    const addButton = document.getElementById("add-widget-button");
    const removeButton = document.getElementById("remove-widget-button");//It would be cool to animate the trash can lid opening over
    const addIcon = addButton.querySelector("svg");
    let addPopup;
    let removePopup;

    addButton.addEventListener("click", e => {
        e.stopPropagation();

        if(buttonToggled){
            addIcon.style.transform = "rotate(0deg)";
            buttonToggled = false;
            dashboard.removeChild(addPopup);
        } else {
            addIcon.style.transform = "rotate(45deg)";
            buttonToggled = true;
            if(addPopup === undefined) {
                addPopup = document.createElement("div");
                addPopup.innerHTML = "This is so skibidi";
                addPopup.classList.add("popup");
                addPopup.id = "add-button-popup";
            }
            dashboard.appendChild(addPopup);
        }
    });
    addButton.addEventListener("click", e => {
    e.stopPropagation();

    if(buttonToggled){
        addIcon.style.transform = "rotate(0deg)";
        buttonToggled = false;
        dashboard.removeChild(addPopup);
    } else {
        addIcon.style.transform = "rotate(45deg)";
        buttonToggled = true;
        if(addPopup === undefined) {
            addPopup = document.createElement("div");
            addPopup.innerHTML = "This is so skibidi";
            addPopup.classList.add("popup");
            addPopup.id = "add-button-popup";
        }
        dashboard.appendChild(addPopup);
    }
});

    document.addEventListener("click", e => {
        if(buttonToggled) {
            addIcon.style.transform = "rotate(0deg)";
            buttonToggled = false;
            dashboard.removeChild(addPopup);
        }
    });
});