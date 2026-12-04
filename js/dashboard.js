
class Widget{
    constructor(id, type, config) {//rounded corners ecetera 
        this.id = id;
        this.width = width;
        this.height = height;
        this.config = config;//rounded corners additionall stuff like styling and background color
        this.widget = document.createElement("div");
        this.widget.id = id;
        this.widget.className = "glass-card widget";
    }
    addContent(html) {
        widget.addInnerHtmlEnd(html);
    }
    resetContent(html) {
        this.widget.innerHTML = html;
    }
    resize(height, width) {//handling for "x" which means keep same size and reject <=0 values
        this.widget.width = width + "px";
        this.widget.height = height + "px";
    }//preferably set an event listener for this wigets widget container to re-alter
}
 
class WidgetContainer {
    widgetRegister = {
        clock(widget, config) {//eventually want to see a dynamic clock face and easy settings
             widget.innerHTML = `
             <h3>${config.title || "Clock"}</h3>
             <p class = "time">--:--:--</p>
            `//cant use id since there can be multiple possible instances of this
            const time = widget.querySelector(".time");
            const update = () => {
                time.textContent = new Date().toLocaleString([], { timeZone: config.timeZone});//instead of using the called timezone here it can be automatically set in config when called from input by the user or automatically
            };
            update();
            setInterval(update, 1000);
        },
        countdown(widget, config) {
            const target = new Date(config.date).getTime();
            widget.innerHTML = `
            <h3>${config.title || "Countdown"}</h3>
            <p class = "countdown">...</p>`;
            t
        },
        custom(widget, config) {

        },
        inpText(widget, config) {
            ijijiiijiijjijijijiiijijij 
        }
    }

    constructor(element ,gap = 16){//gap is in pixels element is where the widget container will be at
        this.element = element;
        this.gap = gap;

    }

    deploy(widget) {//coordinates and widget object

    }
    reAlter() {//when widget is added or removes organizes the rwos and stuff over again 

    }
}