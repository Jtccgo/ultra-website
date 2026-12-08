let holding = false;
let iX = 0;
let iY = 0;
let DRAGGING_TOLERANCE = 3;
let currentX;
let currentY; 
let dX = 0;
let dY = 0;
let ofX = 0;
let ofY = 0;
class Widget{
    /** 
     * @param {HTMLDivElement} div 
     * @param {Object} [config] 
     */
    constructor(div,config = {}) {
        this.holding = false;
        this.div = div;
        this.div.classList.add("widget");
        this.config = config;
        if(Object.hasOwn(config, "template")) {
            Widget.setTemplate(this, config.template);
        }
        if(Object.hasOwn(config, "css")) {
            Widget.setStyle(this);
        }
        if(Object.hasOwn(config, "widgetContainer")) {
            this.widgetContainer = config.widgetContainer;
            this.widgetContainer.add(this);
        } else {
            Widget.makeDraggable(this);
        }
    }
    static addToPage(widget) {
        document.querySelector("main").appendChild(widget.div);
    }
    /**
     * 
     * @param {Widget} widget 
     * @param {Object} template 
     */
    static setTemplate(widget, template) {
        switch(template) {
            case "clock":
                if(document.getElementsByClassName("time").length === 0) setInterval(update, 1000);//checks if any others exist
                widget.div.innerHTML = `
                <div class = "day"></div>
                <br>
                <div class = "time"></div>`;

                let dayDate = "MM/DD/YYYY";
                let timeDate = "HH:MM:SS";

                function updateDay() {
                    const time = new Date();
                    dayDate = `${time.getFullYear()}/${String(time.getMonth() + 1).padStart(2, '0')}/${String(time.getDate()).padStart(2, '0')}`;//have to add one because the months are zero-indexed
                    Array.from(document.getElementsByClassName("day")).forEach(element => {
                        element.innerHTML = dayDate;
                    });
                }
                function updateTime() {
                    const time = new Date();
                    const hours = String(time.getHours()).padStart(2, '0');
                    const minutes = String(time.getMinutes()).padStart(2, '0');
                    const seconds = String(time.getSeconds()).padStart(2, "0");
                    timeDate =  `${hours}:${minutes}:${seconds}`;
                    Array.from(document.getElementsByClassName("time")).forEach(element => {
                        element.innerHTML = timeDate
                    });
                }
                function update() {
                    updateTime();
                    updateDay();
                }
                update();//immediately updates so that the clock doesn't lag
                break;
            case "countdown"://To be implemented
                break;
            case "todo"://to be implemented
                break;

            case "journal"://To be implmented
                break;
        } 
    }
    static setStyle(widget) {
        widget.div.style.cssText += widget.config.css;
    }
    /**
     * 
     * @param {Widget} widget 
     */
    static makeDraggable(widget) {
        const div = widget.div;
        div.style.position = "absolute";//so that way the space left behind when using the method translate doesn't interfere with anything
        div.addEventListener("pointerdown", (e) => {
            widget.holding = true;
            iX = e.clientX;
            iY = e.clientY;
            div.setPointerCapture(e.pointerId);//makes it so that the dragging of the mouse doesn't lose the box
            currentX = ofX;
            currentY = ofY;

            div.style.cursor = "grabbing";
            div.classList.add("select-border");
        });
        div.addEventListener('pointermove', (e) => {
            if(!widget.holding) return;
            dX = Math.max(Math.abs(e.clientX - iX) - DRAGGING_TOLERANCE, 0) * Math.sign(e.clientX - iX);
            dY = Math.max(Math.abs(e.clientY - iY) - DRAGGING_TOLERANCE, 0) * Math.sign(e.clientY - iY);
            
            move(currentX + dX, currentY + dY);
        });
        div.addEventListener('pointerup', (e) => {
            ofX += dX;
            ofY += dY;
            dX = 0;
            dY = 0;
            widget.holding = false;
            div.releasePointerCapture(e.pointerId);

            div.style.cursor = "grab";
            div.classList.remove("select-border");
        });
        function move(x, y) {
            div.style.transform =  `translate(${x}px,  
            ${y}px)`;//have to set the inline style left and top or use js
        }
    }
}
class WidgetContainer{
    constructor(container,config, widgetArray = {}) {
        this.container = container;//adjust style to flex row and eventaully add option for column and also sections and enable saving for accounts
        this.config = config;
        this.widgetArray = widgetArray || {};
    }
    /**
     * @param {Widget} widget
     */
    add(widget) {
       //space out evenly
       //lock in place according to coordinate system
        //make a vertical rule by adding inline blue color background para or span
    }
    /**
     * 
     * @param {Widget} widget 
     */
    remove(widget) {

    }
    reflow() {// has the container maintain size while objectively placing the widgets based on their size

    }

}
const widget = new Widget(document.createElement("div"), {
    template: "clock",
    css: `
    background-color: #1e1e1e;
    color: white;
    padding: 16px;
    border-radius: 10px;
    user-select: none;
    touch-action: none;
    top:50px;
    left:50px;
    width: 200px;
    height: 150;
    `
});
Widget.addToPage(widget);
    widget.div.classList.add("glass-container"); 