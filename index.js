const tags = document.querySelectorAll(".tags__item");
const rawTemplate = document.querySelector("#template").innerHTML;
const compiledTemplate = Handlebars.compile(rawTemplate);
const cardList = document.querySelector(".cards__list");
const input = document.querySelector('.search__container--text');
const search = document.querySelectorAll(".navbar__search--icon");
const searchContainer = document.querySelector(".search__container");
const header = document.querySelector(".tcsheader");
const closebtn = document.querySelector(".search__container--icon");
const suggestions = document.querySelector('.suggestions');
const suggestionsList = document.querySelector('.suggestions__list');
const menu = document.querySelectorAll(".menu__list--item");
const menuTitle = document.querySelectorAll(".menu__list--title");
const menuContent = document.querySelectorAll(".menu__content");
const hamburger = document.querySelector(".tab__hamburger");
const tabMenu = document.querySelector(".tabmenu");
const tabmenuItems = document.querySelectorAll(".tabmenu__title");
const tabSubcontainer = document.querySelectorAll(".tabmenu__subcontainer");
const tabMenuIcon = document.querySelectorAll(".tabmenu__title--icon");
const subcontainerItems = document.querySelectorAll(".accordion-items");
const accordion = document.querySelectorAll(".tabmenu__accordion");
const accordionIcon = document.querySelectorAll(".accordion-icon");
const cardContainer = document.querySelector('.cards');
let selected = 0,
  opened = 0,
  display = 0;
isSecureContext
menu.forEach((item, index) => {
  item.addEventListener("mouseover", () => {
    menu[selected].classList.remove("back");
    item.classList.add("back");
    menuTitle[selected].classList.remove("colorchange");
    menuTitle[index].classList.add("colorchange");
    menuContent[selected].classList.remove("show");
    menuContent[index].classList.add("show");
    selected = index;
  });
});

tabmenuItems.forEach((item, index) => {
  item.addEventListener("click", () => {

    if (opened != index) {
      tabSubcontainer[opened].classList.remove("autoheight");
      tabMenuIcon[opened].classList.remove("fa-chevron-up");
      tabMenuIcon[opened].classList.add("fa-chevron-down");
    }
    tabSubcontainer[index].classList.toggle("autoheight");
    tabMenuIcon[index].classList.toggle("fa-chevron-down");
    tabMenuIcon[index].classList.toggle("fa-chevron-up");
    opened = index;
  });
});

subcontainerItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    if (display != index) {
      accordion[display].classList.remove("autoheight");
      accordionIcon[display].classList.remove("fa-minus");
      accordionIcon[display].classList.add("fa-plus");
    }
    accordion[index].classList.toggle("autoheight");
    accordionIcon[index].classList.toggle("fa-plus");
    accordionIcon[index].classList.toggle("fa-minus");
    display = index;
  });
});

hamburger.addEventListener("click", () => {
  tabMenu.classList.toggle("tabshow");
  hamburger.children[0].classList.toggle("upper");
  hamburger.children[1].classList.toggle("hide");
  hamburger.children[2].classList.toggle("lower");
});

const generatecards = (res) => {
    if(res.data.length==0){
        const element = {
            "title": "No Result Found...Ye acha bat nahi hai!!!",
        }
        res.data.push(element);
    }
    const generatedHTML = compiledTemplate(res);
    cardList.innerHTML = generatedHTML;
}

const alltag = (arr) => {
    tags.forEach((tag) => {
        tag.classList.remove("activetag");
      });
    tags[0].classList.add("activetag");
    generatecards({data: arr});
}

const othertags = (arr, tag) => {
    let temparr=[];
    tags[0].classList.remove("activetag");
    if (tag.classList.contains("activetag")) {
        tag.classList.remove("activetag");
        let count = 0;
        tags.forEach((tagitem) => {
            if (tagitem.classList.contains("activetag")) {
                count++;
            }
        });
        if (count == 0) {
            tags[0].classList.add("activetag");
            temparr=arr;
        }
        } else {
            tag.classList.add("activetag");
        }

    tags.forEach((tagitem) => {
        if (tagitem.classList.contains("activetag")) {
            arr.forEach((item) => {
                if (item.tag == tagitem.children[0].innerHTML)
                temparr.push(item);
            });
        }
    });
    generatecards({data: temparr});
}

const getsuggestions = (arr) => {
    let suggestionsArray=[];
    arr.forEach(item => {
        const tempArray  = item.title.split(" ");
        tempArray.some(word => {
        if(word.toLowerCase().indexOf(input.value.toLowerCase())==0){
            suggestionsArray.push(item.title);
            return true;
        }
        })
        if(input.value.indexOf(" ")>-1 && item.title.toLowerCase().indexOf(input.value.toLowerCase())>-1){
            suggestionsArray.push(item.title);
        }
    })
    return suggestionsArray;
}

const getCards = (arr) => {
    let cardsArray=[];
    arr.forEach(item => {
        const tempArray  = item.title.split(" ");
        tempArray.some(word => {
        if(word.toLowerCase().indexOf(input.value.toLowerCase())==0){
            cardsArray.push(item);
            return true;
        }
        })
        if(input.value.indexOf(" ")>-1 && item.title.toLowerCase().indexOf(input.value.toLowerCase())>-1){
            cardsArray.push(item);
        }
    })
    return cardsArray;
}

fetch("data.json")
  .then((response) => response.json())
  .then((res) => {
    const originalData = res.data;

    alltag(originalData);

    let cardsArray;

    input.addEventListener('keyup', (e) => {
        if(input.value == ""){
            suggestions.classList.remove('block');
        }else{
            let currarr = [];
            if(tags[0].classList.contains('activetag')){
                currarr = originalData;
            }else{
                tags.forEach(tag => {
                    if(tag.classList.contains('activetag')){
                        originalData.forEach(item => {
                            if(item.tag == tag.children[0].innerHTML)
                            currarr.push(item);
                        })
                    }
                })
            }
            const suggestionsArray = getsuggestions(currarr);
            cardsArray = getCards(currarr);
            suggestionsList.innerHTML = '';
            if(suggestionsArray.length == 0){
                const li = `<li class="suggestions__item"><p class="suggestions__item--text">No Result Found!</p></li>`;
                suggestionsList.innerHTML += li;
              }
              else{
                suggestionsArray.forEach((title) => {
                    const li = `<li class="suggestions__item" tabindex="0"><p class="suggestions__item--text">${title}</p></li>`;
                    suggestionsList.innerHTML += li;
                });
            }
            suggestions.classList.add('block');
            if(e.key == 'Enter'){
                generatecards({data: cardsArray});
                suggestions.classList.remove('block');
            }
        }

        for(let i=0;i<suggestionsList.children.length;i++){
            suggestionsList.children[i].addEventListener('click', () => {
                suggestions.classList.remove('block');
                const temparr = [];
                originalData.forEach(element => {
                    if(suggestionsList.children[i].children[0].innerHTML == element.title){
                        temparr.push(element); 
                    }
                })
                generatecards({ data:  temparr});
            })
        }
    })

    

    tags.forEach(tag =>{
        tag.addEventListener('click', () => {
            if (tag.children[0].innerHTML == "All") {
                if(input.value == ""){
                    alltag(originalData);
                }else{
                    alltag(cardsArray);
                }  
            }
            else{
                if(input.value == ""){
                    othertags(originalData, tag);
                }else{
                    othertags(cardsArray, tag);
                }
            }
        })
    })

    search.forEach(item => {
        item.addEventListener("click", () => {
            searchContainer.classList.add("translate");
            header.classList.remove("fixed");
            input.focus();
            input.value = "";
        })
    })

    closebtn.addEventListener("click", () => {
        input.value = "";
        searchContainer.classList.remove("translate");
        header.classList.add("fixed");
        suggestions.classList.remove('block');
        if(tags[0].classList.contains('activetag')){
            generatecards({data: originalData});
        }else{
            let temparr = [];
            tags.forEach((tagitem) => {
                if (tagitem.classList.contains("activetag")) {
                    originalData.forEach((item) => {
                        if (item.tag == tagitem.children[0].innerHTML)
                        temparr.push(item);
                    });
                }
            });
            generatecards({data: temparr});
        }
    })

    cardContainer.addEventListener('click', (e) => {
        suggestions.classList.remove('block');
    })

})



