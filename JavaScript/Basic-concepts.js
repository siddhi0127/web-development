<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1 id="title">javascript concepts</h1>
    <button id="btn">Get Started</button>
   
    <div id="container"></div>

    <div id="myDiv"> This div will remove</div>
     <button onclick="removeDiv()">Click Here !</button>

    //mouseover
    <div id="box">Hver over me</div>

    //keyup event 
    <input type="text" id="inputbox" placeholder="Test key event">


   
    <script>
        let heading=document.getElementById("title").innerHTML="Welcome to Javascript";

        let btnClr =document.getElementById("btn").style.backgroundColor="red";
        

        let paragraphs = document.createElement("p");
        paragraphs.textContent="Hello this is new paragraph";
        document.getElementById("container").appendChild(paragraphs);

        function removeDiv(){
            document.getElementById("myDiv").remove();
        }

        document.getElementById("btn").addEventListener("click",function(){
            alert("button clicked");
        });

        //mouseover
        let box=document.getElementById("box");
        box.addEventListener("mouseover",function(){
            box.style.backgroundColor="pink";
        });

        box.addEventListener("mouseout",function(){
            box.style.backgroundColor="yellow";
        })

        //key event
        document.getElementById("inputbox").addEventListener("keydown",(event)=>{
            console.log("Key pressed:", event.key);
        });

    </script>
</body>
</html>
