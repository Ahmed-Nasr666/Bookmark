
var bookName = document.getElementById('Name');
var bookUrl = document.getElementById('URL');
var bookTr = document.getElementById('tr1');
var body2 = document.getElementById('bodyy');
var sec2 = document.getElementById('secc');

if(localStorage.getItem('books') != null){
    var productlist = JSON.parse(localStorage.getItem('books'));
    displaycard(productlist);
}else{
    var productlist = [];
}


function Addbook(){
    var book = {
        name : bookName.value,
        url  : bookUrl.value
    }
    if(bookUrl.value.startsWith("https://") || bookUrl.value.startsWith("http://")){
        if(bookName.value.length >=3){
             productlist.push(book);
    console.log(productlist);
    localStorage.setItem('books',JSON.stringify(productlist));
    clearform();
    displaycard(productlist);
        } else{
            sec2.classList.remove('d-none');
            sec2.classList.add('d-flex');
         document.getElementById('secc').innerHTML=`<div class="bg-white p-4 rounded-3" >
        <div class="contop d-flex justify-content-between">
            <div class="conrirght d-flex">
            <div class="c1 bg-danger rounded-circle me-2" style="width: 18px; height: 18px;"></div>
            <div class="c2 bg-warning rounded-circle me-2" style="width: 18px; height: 18px;"></div>
            <div class="c3 bg-success rounded-circle " style="width: 18px; height: 18px;"></div>
            </div>
            <div class="conleft">
                <button onclick="deletvalid()" class="border-0 bg-white"><i class="fa-solid fa-xmark fs-4"></i></button>
            </div>
        </div>
        <div class="condown mt-4">
            <div class="content">
                <p style="font-size: 21px; font-weight: 500;">Site Name or Url is not valid, Please follow the rules below :</p>
                <ul class="list-unstyled">
                    <li class="mb-2" style="font-size: 18px;"> <i class="fa-regular fa-circle-right p-2 me-2" style="color: #bb4120;"></i> Site name must contain at least 3 characters</li>
                    <li style="font-size: 18px;"> <i class="fa-regular fa-circle-right p-2 me-2" style="color: #bb4120;"></i> Site URL must be a valid one</li>
                </ul>
            </div>
        </div>
        </div>`
    }
    }
    else{
        sec2.classList.remove('d-none');
        sec2.classList.add('d-flex');
        document.getElementById('secc').innerHTML=`<div class="bg-white p-4 rounded-3">
        <div class="contop d-flex justify-content-between">
            <div class="conrirght d-flex">
            <div class="c1 bg-danger rounded-circle me-2" style="width: 18px; height: 18px;"></div>
            <div class="c2 bg-warning rounded-circle me-2" style="width: 18px; height: 18px;"></div>
            <div class="c3 bg-success rounded-circle " style="width: 18px; height: 18px;"></div>
            </div>
            <div class="conleft">
                <button onclick="deletvalid()" class="border-0 bg-white"><i class="fa-solid fa-xmark fs-4"></i></button>
            </div>
        </div>
        <div class="condown mt-4">
            <div class="content">
                <p style="font-size: 21px; font-weight: 500;">Site Name or Url is not valid, Please follow the rules below :</p>
                <ul class="list-unstyled">
                    <li class="mb-2" style="font-size: 18px;"> <i class="fa-regular fa-circle-right p-2 me-2" style="color: #bb4120;"></i> Site name must contain at least 3 characters</li>
                    <li style="font-size: 18px;"> <i class="fa-regular fa-circle-right p-2 me-2" style="color: #bb4120;"></i> Site URL must be a valid one</li>
                </ul>
            </div>
        </div>
        </div>`
    }
}
function deletvalid(){
    sec2.classList.add('d-none');
}
function clearform(){
    bookName.value=null;
    bookUrl.value=null;
}
function displaycard(arr){
    var cartoona = ``;
    for(var i=0 ; i<arr.length ; i++){
        cartoona+=`<tr class="bg-white">
         <td class="py-3">${i}</td>
                        <td>${arr[i].name}</td>
                        <td>
                            <a href="${arr[i].url}"><button class="btn btn-success px-3"> <i class="fa-solid fa-eye pe-2 "></i> Visit</button></a>
                        </td>
                        <td>
                            <button onclick="deletebook(${i})" class="btn btn-danger"> <i class="fa-solid fa-trash-can"></i> Delete</button>
                        </td>
                        </tr>`
    }
    bookTr.innerHTML=cartoona;
}
function deletebook(deleteindex){
    console.log(deleteindex);
    productlist.splice(deleteindex,1);
    localStorage.setItem("books",JSON.stringify(productlist))
    displaycard(productlist);

}