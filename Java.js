var num = 0

function Press(){
    num=num+1
    console.log(num)
    document.getElementById("Tries").innerHTML=num
    document.getElementById("Sad").src="https://st2.depositphotos.com/1001911/7684/v/600/depositphotos_76840879-stock-illustration-depressed.jpg"

}

function SadHappy(){
    Press()
    document.getElementById("Sad").src="https://st.depositphotos.com/1001911/1554/v/600/depositphotos_15540341-stock-illustration-thumb-up-emoticon.jpg"
}

function Restart(){
    num=0
    console.log(num)
    document.getElementById("Tries").innerHTML="_"
    document.getElementById("Sad").src="https://st2.depositphotos.com/1001911/7684/v/600/depositphotos_76840879-stock-illustration-depressed.jpg"
}