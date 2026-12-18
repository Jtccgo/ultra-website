//Dashboard event listeners
let buttonToggled = false;
document.addEventListener("DOMContentLoaded", () => {
    //Muuri dashboard
    const dashboard = new Muuri('.grid', {dragEnabled: true});
    

    const addButton = document.getElementById("add-widget-button");
    const removeButton = document.getElementById("remove-widget-button");//It would be cool to animate the trash can lid opening over
    const addIcon = addButton.querySelector("svg");
    addButton.addEventListener("click", e => {
        e.stopPropagation();

        if(buttonToggled){
            addIcon.style.transform = "rotate(0deg)";
            buttonToggled = false;
        } else {
            addIcon.style.transform = "rotate(45deg)";
            buttonToggled = true;
        }
    });
    document.addEventListener("click", e => {
        if(buttonToggled) {
            addIcon.style.transform = "rotate(0deg)";
            buttonToggled = false;
        }
    });
});