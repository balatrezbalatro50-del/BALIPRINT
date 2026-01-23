//SELECT ALL ELEMENTS
const filterItem = document.querySelector(".items");
const filterImg = document.querySelectorAll(".imag");

window.onload = ()=>{ 
    filterItem.onclick = (selectedItem)=>{
        if(selectedItem.target.classList.contains("item")){
            filterItem.querySelector(".active").classList.remove("active");
            selectedItem.target.classList.add("active");
            let filterName = selectedItem.target.getAttribute("data-name");
            filterImg.forEach((Image)=>{
                let filterImages = Image.getAttribute("data-name");
                if ((filterImages == filterName) || filterName == "TODO"){
                    Image.classList.remove("hide");
                    Image.classList.add("show");
                } else{
                    Image.classList.add("hide");
                    Image.classList.remove("show");
                }
            });
        }
    } 
    for (let index = 0; index < filterImg.length; index++) {
        filterImg[index].setAttribute("onclick", "preview(this)");
    }
}

//WINDOW
const previewBox = document.querySelector(".preview-box"),
previewImg = previewBox.querySelector("img"),
categoryName = previewBox.querySelector(".titles p"),
closeIcon = previewBox.querySelector(".icon"),
shadow = document.querySelector(".shadow");

//full screen image
function preview(element){
    document.querySelector("body").style.overflow = "hidden";
    let selectedPrevImg = element.querySelector("img").src;
    let selectedImgCategory = element.getAttribute("data-name");
    categoryName.textContent = selectedImgCategory;
    previewImg.src = selectedPrevImg;
    previewBox.classList.add("show");
    shadow.classList.add("show");
    
    closeIcon.onclick = ()=>{
        previewBox.classList.remove("show");
        shadow.classList.remove("show");
        document.querySelector("body").style.overflow = "scroll";
    }
}