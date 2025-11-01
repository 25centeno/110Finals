// Stylesheet //
const stylesheet = document.styleSheets[0]

// Variables //


// Main Functions //
function header(){
    const header = Array.from(stylesheet.cssRules).find(rule => {return rule.selectorText === 'header';});
    const headerH1 = Array.from(stylesheet.cssRules).find(rule => {return rule.selectorText === 'header h1';});
    const currentlyOn = Array.from(stylesheet.cssRules).find(rule => {return rule.selectorText === '#CurrentlyOn';});
    const headerLinks = Array.from(stylesheet.cssRules).find(rule => {return rule.selectorText === 'nav ul li a';});
    const headerLinksHover = Array.from(stylesheet.cssRules).find(rule => {return rule.selectorText === 'nav a:hover';});


    function headerChange(value){
        if (value == 'Type1'){
            header.style.backgroundColor = "rgb(75, 75, 85)"
            headerH1.style.color = "white"
            currentlyOn.style.color = "white"
            headerLinks.style.color = "grey"
            headerLinksHover.style.color = "white"
            header.style.height = "100px"
        } else if (value == 'Type2'){
            header.style.backgroundColor = "white"
            headerH1.style.color = "black"
            currentlyOn.style.color = "orange"
            headerLinks.style.color = "black"
            headerLinksHover.style.color = "orange"
            header.style.height = "100px"
        } else if (value == 'Type3'){
            header.style.backgroundColor = "white"
            headerH1.style.color = "black"
            currentlyOn.style.color = "orange"
            headerLinks.style.color = "black"
            headerLinksHover.style.color = "orange"
            header.style.height = "85px"
        }
    }

    function scrollPosition(){
        if (window.scrollY == 0){
            headerChange('Type1')
        } else if (window.scrollY != 0 && window.scrollY < 200){
            headerChange('Type2')
        } else {
            headerChange('Type3')
        }
    }


    window.addEventListener("scroll", () => {
        scrollPosition()
    })

    scrollPosition()
}


// Start //
header()