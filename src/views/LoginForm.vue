<template>
<div class="full-page">
    <img class="logo" src="../assets/gg.png" />
    <div class="totalBox">
        <h1>Login</h1>
        <div class="register">
            <input type="text" placeholder="Enter UserName" />
            <input type="text" placeholder="Enter Password" />
            <button>Login</button>
            <div class="link">
                <a href="https://www.google.com/" class="link-text" target="_blank" rel="noopener noreferrer">Forget Password</a>
                <a href="#/signup" class="link-text-2" target="_blank" rel="noopener noreferrer">Sign Up</a>
            </div>
        </div>
    </div>
</div>
</template>
<script>
export default{
    name: 'LoginForm'
}
</script>

<style>
html, body {
  height: 100%; /* Ensure html and body are 100% height */
  margin: 0;
  padding: 0;
  background-color: rgb(250, 246, 241); /* Set full-page background color */
}
.logo{
    width: 300px;
    height: 200px;
    padding-inline: 20px;
}
.h1{
    margin: 0 10px;
}
.register input{
    width: 300px;
    height: 40px;
    padding-left: 20px;
    display: block;
    margin-bottom: 30px;
    margin-right: auto;
    margin-left: auto;
    border: 1px solid pink;
}
.register button{
    width: 320px;
    height: 40px;
    background: lightpink;
    border: lightpink;
    cursor: pointer;
}
.totalBox{
    display: block;
    border: 2px solid black;
    padding: 70px;
    border-radius: 5px;
    margin: auto;
    width: 300px;
    justify-content: center;

}
.link{
    padding-top: 10px;
    text-align: center;
}
.link-text{
    display: inline-block;
    margin-right: 20px;
    
}
.full-page{
  min-height: 100vh; /* Ensure the div covers the entire viewport */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

</style>