const API = "https://api.exchangerate-api.com/v4/latest/USD";

let select = document.querySelectorAll(".Currency");

let btn = document.getElementById("btn");

let input = document.getElementById("input");

let msg = document.getElementById("msg");

fetch(API)
  //  console.log(fetch(API));

  .then((res) => res.json())
  // .then((res) => console.log(res.json()));

  .then((res) => displayDropDown(res));
  // .then(res =>console.log(displayDropDown(res)));

function displayDropDown(res) {
  // res - Array convert

  let curr = Object.entries(res.rates);
  //   console.log(Object.entries(res.rates));

  //Array to loop convert
  for(let i = 0; i<curr.length; i++){
    // console.log(curr[i][0]);

    // select option create
    let opt = `<option value="${curr[i][0]}">${curr[i][0]}</option>` ;
    // console.log(opt);

    // DropDown add for all content use + operator
    select[0].innerHTML += opt;
    select[1].innerHTML += opt;
  }
}


// button

btn.addEventListener("click",()=>{
    let curr1 = select[0].value;
    let curr2 = select[1].value;
    let inputVal = input.value;

    // Validation  - input emput and 0 error show
    if(!inputVal || inputVal <=0){
        msg.innerText = "Enter a valid amount";
        return;
    }

    // same currency  - error

    if(curr1 === curr2){
        msg.innerText = "Both Currencies are same";
        return;
    }

    msg.innerText = "" ;      // clear message

    convert(curr1, curr2, inputVal);
});


function convert(curr1,curr2,inputVal){
    const host = `https://api.exchangerate-api.com/v4/latest/${curr1}`;
    fetch(host)
    .then(res => res.json())
    .then(data => {
        let rate = data.rates[curr2];
        let result = inputVal * rate;

        document.getElementById("result").value = result.toFixed(2);
    })
    .catch((err) =>{
        msg.innerText = "Error fetching data"
    });
}
