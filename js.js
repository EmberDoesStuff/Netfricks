const username = document.getElementById('username');
const password = document.getElementById('password');
const dob = document.getElementById('dob');
const pname = document.getElementById('pname');
const mmn = document.getElementById('mmn');
const ssn = document.getElementById('ssn');

function doSomething() {
    if (username.value == 'username') {
        if (password.value == 'password') {
            if (pname.value == 'Hoppy Hopscotch') {
                if (mmn.value == 'mothersmaidenname') {
                    if (ssn.value == '123') {
                        alert("ihigihiihi sigs im gona kill myserlff araeaa vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts vivis just spilling her guts")
                        location.href = "home.html";
                    }
                }
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("buttonlogin");
    button.addEventListener("click", doSomething);
});



function changevidsrc(clicked_id) {

    const source1 = document.getElementById('source1');
    source1.setAttribute('src', 'http://techslides.com/demos/sample-videos/small.mp4');


    source1.src = "assets/videos/" + clicked_id + ".mp4";
}

