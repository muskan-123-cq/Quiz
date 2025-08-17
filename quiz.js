const start = document.querySelector("#start");
const main = document.querySelector("#main");
const box = document.querySelector("#box");

let arr = [
    {
        ques: "Which company developed JavaScript?",
        option: [
            "a.) Microsoft ",
            "b.) Netscape ",
            "c.) Sun Microsystems",
            "d.) Oracle",
        ],
        ans: 1,
    },
    {
        ques: "What does 'NaN' stand for in JavaScript?",
        option: [
            "a.) Not a Name ",
            "b.) Not a Null",
            "c.) Not a Number",
            "d.) Null and Nothing",
        ],
        ans: 2,
    },
    {
        ques: "Which symbol is used for single-line comments in JavaScript?",
        option: [
            "a.) <!-- -->",
            "b.) ##",
            "c.) //",
            "d.) /**/",
        ],
        ans: 2,
    },
    {
        ques: "Which of the following is not a JavaScript data type?",
        option: [
            "a.) Number",
            "b.) Undefined",
            "c.) Float",
            "d.) Boolean",
        ],
        ans: 2,
    },
    {
        ques: "What is the output of 'typeof null'?",
        option: [
            "a.) 'null'",
            "b.) 'object'",
            "c.) 'undefined'",
            "d.) 'string'",
        ],
        ans: 1,
    },
    {
        ques: "Which method converts a JSON string to a JavaScript object?",
        option: [
            "a.) JSON.stringify()",
            "b.) JSON.parse()",
            "c.) JSON.toObject()",
            "d.) JSON.objectify()",
        ],
        ans: 1,
    },
    {
        ques: "Which keyword declares a block-scoped variable?",
        option: [
            "a.) var",
            "b.) let",
            "c.) const",
            "d.) both let and const",
        ],
        ans: 3,
    },
    {
        ques: "Which function is used to delay execution in JavaScript?",
        option: [
            "a.) delay()",
            "b.) sleep()",
            "c.) wait()",
            "d.) setTimeout()",
        ],
        ans: 3,
    },
    {
        ques: "Which object represents the browser window?",
        option: [
            "a.) document",
            "b.) window",
            "c.) screen",
            "d.) navigator",
        ],
        ans: 1,
    },
    {
        ques: "Which array method adds elements to the end of an array?",
        option: [
            "a.) push()  ",
            "b.) pop() ",
            "c.) shift() ",
            "d.) unshift() ",
        ],
        ans: 0,
    },
]
start.addEventListener("click", showQues);
let index = 0;
let temp = -1;
let score = 0;
let response = [];

function showQues() {
    start.style.display = "none";
    box.innerHTML = '';
    let ques, option;
    // console.log(Math.floor(Math.random()*10));
    ques = document.createElement("h1");
    ques.textContent = index + 1 + " .) " + arr[index].ques;

    let submit = document.createElement("button");
    submit.innerText = "Submit";

    let div = document.createElement("div");

    let skip = document.createElement("button");
    skip.textContent = "Skip";

    arr[index].option.forEach((element, ind) => {
        let btn = document.createElement("button");
        btn.innerHTML = element;
        btn.onclick = () => {
            if (temp == -1) {
                temp = ind;
                btn.style.backgroundColor = "grey";
            }
        }
        btn.style.display = "block";
        btn.style.margin = "30px";
        div.appendChild(btn);
    })

    box.append(ques, div, submit, skip);

    skip.setAttribute("id", "skip");
    skip.addEventListener("click", () => {
        index++;
        if(index<9)
        showQues(index);
    else
    display();
    })

    submit.setAttribute("id", "submit");

    // document.innerHTML = "";

    submit.addEventListener('click', () => {
        if (temp == -1) {
            alert("First Select ");
            return;
        }
        let obj = {
            ans: temp,
            id: index
        }
        if (temp == arr[index].ans) {
            score++;
        }
        response.push(obj);

        temp = -1;
        if (index < 9) {
            index++;
            showQues();
        }
        else {
            display();
        }
    })
    function display() {
        box.innerHTML = "";
        let h1 = document.createElement("h1");
        h1.innerHTML = "FINAL SCORE " + "  " + score + "/10";
        h1.setAttribute("id", "h1");

        box.append(h1);

        response.forEach((el, id) => {
            let box2 = document.createElement('div');
            let h2 = document.createElement('h2')
            h2.innerHTML = arr[id].ques;
            let res = document.createElement('h3');
            let answer = document.createElement("h3");
            res.style.display = "inline-block";
            answer.style.display = "inline-block";
            if (el.ans == arr[id].ans) {
                res.innerHTML = 'Correct Answer';
                res.setAttribute("id", "correct");
                answer.innerHTML = "----" + arr[id].option[response[id].ans];

            }
            else {
                res.innerHTML = 'Wrong Answer';
                res.setAttribute("id", "wrong");
                answer.innerHTML = "----Correct Ans is => " + arr[id].option[arr[id].ans];
            }

            box2.setAttribute("id", "box2");

            box2.append(h2, res, answer);
            box.append(box2);
        }
        )
    }
}




