// let graph = document.getElementById("graph");
// let graph1 = document.getElementById("graph1");
// let graph2 = document.getElementById("graph2");

// let data = [true,123,"abcd",{
//     name:"BATOOL",
//     email: "battool2601f@aptechorg.com",
//     userID:1234
// }];
// graph.innerHTML=data[3].name;
// graph1.innerHTML=data[3].email;
$.ajax({
  type: "GET",
  url: "https://jsonplaceholder.typicode.com/comments?postId=1",
  dataType: "Json",
  success: function (response) {
      console.log(response);
    response.forEach(response => {
      $("<h1>").text(response.userId).appendTo("body");
      $("<h2>").text(response.id).appendTo("body");
      $("<h3>").text(response.title).appendTo("body");
      $("<h4>").text(response.body).appendTo("body");
    });
  },
});

