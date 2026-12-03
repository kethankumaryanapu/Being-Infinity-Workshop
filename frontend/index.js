var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    },
]

var curId = 0;

function toggleUser() {
    curId = (curId + 1) % users.length;
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");

    userImage.src = users[curId].image;
    userGender.innerHTML = users[curId].gender;
    userName.innerHTML = users[curId].name;

}

function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");
            var userImage = document.getElementById("user-image");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
        })

    Catch(function (error) {
        console.log(err);
    })
}