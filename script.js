const chaiFontSizes = {
    "xs": "12px",
    "sm": "14px",
    "base": "16px",
    "lg": "18px",
    "xl": "20px",
    "2xl": "24px",
    "3xl": "30px",
    "4xl": "36px",
    "5xl": "48px",
    "6xl": "60px",
    "7xl": "72px",
    "8xl": "96px",
    "9xl": "128px",
}

const chaiColors = {
    "red100": "#fee2e2",
    "red200": "#f87171",
    "red300": "#dc2626",
    "red400": "#7f1d1d",

    "yellow100": "#fef9c3",
    "yellow200": "#facc15",
    "yellow300": "#ca8a04",
    "yellow400": "#713f12",

    "sky100": "#bae6fd",
    "sky200": "#38bdf8",
    "sky300": "#0284c7",
    "sky400": "#0c4a6e",

    "emerald100": "#d1fae5",
    "emerald200": "#34d399",
    "emerald300": "#059669",
    "emerald400": "#065f46",

    "violet100": "#ede9fe",
    "violet200": "#c4b5fd",
    "violet300": "#8b5cf6",
    "violet400": "#5b21b6",

    "slate100": "#e2e8f0",
    "slate200": "#94a3b8",
    "slate300": "#475569",
    "slate400": "#1e293b",

}

const chaiCss = {
    //padding
    "p": function(n) {
        n = Number(n);
        return `padding: ${n*2}px`;
    },
    
    "px": function(n) {
        n = Number(n);
        return `padding-left: ${n*2}px; padding-right: ${n*2}px`;
    },
    
    "py": function(n) {
        n = Number(n);
        return `padding-top: ${n*2}px; padding-bottom: ${n*2}px`;
    },
    
    "pl": function(n) {
        n = Number(n);
        return `padding-left: ${n*2}px`;
    },

    "pr": function(n) {
        n = Number(n);
        return `padding-right: ${n*2}px`;
    },
    
    "pt": function(n) {
        n = Number(n);
        return `padding-top: ${n*2}px`;
    },
    
    "pb": function(n) {
        n = Number(n);
        return `padding-bottom: ${n*2}px`;
    },
    
    //margin
    "m": function(n) {
        n = Number(n);
        return `margin: ${n*2}px`;
    },

    "mx": function(n) {
        n = Number(n);
        return `margin-left: ${n*2}px; margin-right: ${n*2}px`;
    },
    
    "my": function(n) {
        n = Number(n);
        return `margin-top: ${n*2}px; margin-bottom: ${n*2}px`;
    },
    
    "ml": function(n) {
        n = Number(n);
        return `margin-left: ${n*2}px`;
    },

    "mr": function(n) {
        n = Number(n);
        return `margin-right: ${n*2}px`;
    },
    
    "mt": function(n) {
        n = Number(n);
        return `margin-top: ${n*2}px`;
    },
    
    "mb": function(n) {
        n = Number(n);
        return `margin-bottom: ${n*2}px`;
    },

    //font-size
    "text": function(str) {
        return `font-size: ${chaiFontSizes[str]}`;
    },

    //font-color
    "color": function(str) {
        return `color: ${chaiColors[str]}`
    },

    //background-color
    "bg": function(str) {
        return `background-color: ${chaiColors[str]}`;
    },    

    //width
    "w": function(n) {
        return `width: ${n*2}px`;
    },
    
    "wscreen": "width: 100vw",
    
    //height
    "h": function(n) {
        return `height: ${n*2}px`;
    },

    "hscreen" : "height: 100vh",

    //border
    "bordersolid":"border-style: solid",
    "borderdashed":"border-style: dashed",
    "borderdotted":"border-style: dotted",
    "borderdouble":"border-style: double",

    "border": function(str) {
        return `border-color: ${chaiColors[str]}`;
    },

    "rounded": function(n) {
        n = Number(n);
        return `border-radius: ${n}px`
    },
    
    //flex-box
    "flex": "display: flex",

    "justifystart": "justify-content: flex-start",
    "justifyend": "justify-content: flex-end",
    "justifycenter": "justify-content: center",
    "justifybetween": "justify-content: space-between",
    "justifyaround": "justify-content: space-around",
    "justifyevenly": "justify-content: space-evenly",
    "justifystretch": "justify-content: stretch",
    "justifybaseline": "justify-content: baseline",


    "itemsstart": "align-items: flex-start",
    "itemsend": "align-items: flex-end",
    "itemscenter": "align-items: center",
    "itemsbaseline": "align-items: baseline",
    "itemsstretch": "align-items: stretch",

    "gap": function(n) {
        n = Number(n);
        return `gap: ${n}px`;
    },

    "gapx": function(n) {
        n = Number(n);
        return `column-gap: ${n}px`;
    },
    
    "gapy": function(n) {
        n = Number(n);
        return `row-gap: ${n}px`;
    },


}

const allElements = document.body.querySelectorAll("*");

for(let ele of allElements) {
    const classes = ele.classList;
    let inlineCss = "";
    classes.forEach(cls => {
        let parts = cls.split("-");

        if(parts.length==2) {
            inlineCss+= `${chaiCss[parts[1]]};`;
        }
        else {
            //part[0] = chai
            //part[1] = p or m or text
            //part[2] = the size
            if(parts[1] in chaiCss) {
                inlineCss+= `${chaiCss[parts[1]](parts[2])};`;
            }
        }


    });
    ele.setAttribute("style", inlineCss);
}