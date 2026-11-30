
class Widget{
    constructor(id, type, config) {//rounded corners ecetera 
        this.id = id;
        this.width = width;
        this.height = height;
        this.info = info;//rounded corners additionall stuff like styling and background color
        this.widget = document.createElement("div");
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
        clock(config) {
            
        },
        countdown(config) {

        },
        custom(config) {

        },
        inpText(config) {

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