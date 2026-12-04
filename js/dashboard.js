
class Widget{
    constructor(id, type, config) {//rounded corners ecetera 
        this.id = id;
        this.width = config.width || 240;
        this.height = config.height || 160;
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
            const countdown = widget.querySelector(".countdown");
            const update = () => {
                const residual = Math.max(0, target - Date.now());//The following BIG numbers are represented in milliseconds 
                const days = Math.floor(residual/86400000);
                const hours = Math.floor((residual % 86400000)/3600000);
                const minutes = Math.floor((residual % 36000000) /60000);
                const seconds = Math.floor((residual % 60000)/1000);
                countdown.textContent = `${days}days ${hours}hours ${minutes}minutes ${seconds}seconds`;
            };
            update();
            setInterval(update, 1000);
        },
        custom(widget, config) {
            /*To be installed later*/
        },
        inpText(widget, config) {
            /*To be installed later*/  
        }
    }

    constructor(element ,gap = 16){//gap is in pixels element is where the widget container will be at
        this.element = element;
        this.gap = gap;

    }

    deploy(widget) {//coordinates and widget object | Need to make case sensitivity so it wont break and make the features more robust
        const ele = widget.widget;
        const thing = this.widgetRegister[widget.type];
        if (typeof thing === "function") {
            thing(widget, widget.config);
        }
        ele.style.position = "absolute";
        ele.style.left = widget.x + "px";
        ele.style.top = widget.y + "px";
        ele.style.margin = "16px";
        this.element.appendChild(ele);
        this.reAlter();
    }
    reAlter() {//when widget is added or removes organizes the rwos and stuff over again 
        this.element.style.position = "relative";
        this.element.style.gap = this.gap + "px";
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const centerContent = document.getElementById("center-content");
    const wContainer = new WidgetContainer(centerContent, 16);
    wContainer.reAlter();
    document.querySelectorAll("[data-widget-type]").forEach((src) => {
        src.setAttribute("draggable", "true");
        src.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", src.dataset.widgetType);
        });
    });
    centerContent.addEventListener("dragover", (e) => {
        e.preventDefault();
    });
    centerContent.addEventListener("drop", (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData("text/plain");//gets info 
        const rect = centerContent.getBoundingClientRect();
        const xCoord = Math.max(0, Math.round(e.clientX - rect.left + centerContent.scrollLeft));
        const yCoord = Math.max(0, Math.round(e.clientY - rect.top + centerContent.scrollTop));
        const id = `${type}-${Date.now()}`;
        const config = type === "countdown" ? {title: "Countdown", date: Date.now() + 86400000 * 3} : {title: type};
        const widget = new Widget(id, type, config);
        widget.x = xCoord;//I think this is where it might be breaking paritally
        widget.y = yCoord;
        wContainer.deploy(widget);
    });

})