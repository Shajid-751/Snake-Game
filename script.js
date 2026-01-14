let game=document.getElementById("game");
// get the context:
let cont=game.getContext("2d");

// score:
let sco=document.getElementById("sco");
// 2d--> for fillrect..
let fx;
let fy;
// values for add to move snake:
let xv=25;
let yv=0; 
let u=25;

// game over:
let act=true;
// game to start:
let st=false;
// game to pause:
let pau=false;
// valus for score:
let score=0;
  // values for snake:
let v=[
    {x:u*3,y:0},//4th box
    {x:u*2,y:0},//3rd box
    {x:u,y:0},//2nd box
    {x:0,y:0} //1st box
]

// check the direction:
window.addEventListener("keydown",key);

// call the function to style the board:
start();
function start(){
    // fill the color:
    cont.fillStyle="#212121";
    // how the color spread:
    // fillRect(xstart,ystart,width,height);
    cont.fillRect(0,0,500,500);
    cr();
    dis();
    // snake();
    // move();
    // clear();
    // snake();
    snake();
}
  // create a box:
function cr(){
    fx=Math.floor(Math.random()*500/u)*u;
    fy=Math.floor(Math.random()*500/u)*u;
}
   // function to displaybox:
function dis(){
    // color:
    cont.fillStyle="red";
    cont.fillRect(fx,fy,u,u);
}

  // creating snake:
function snake(){
    cont.fillStyle="#22C1C3"; 
        // To separate the box:
        // stroke:
    cont.strokeStyle="black";
    v.forEach((value)=>{
        cont.fillRect(value.x,value.y,u,u);
        cont.strokeRect(value.x,value.y,u,u);
    })
}

  // to move the snake:
function move(){
    let top={x:v[0].x+xv,
            y:v[0].y+yv}
    // adding a new box:
    v.unshift(top);
      
     // if snake eat circle --> it's size will increase:
    if(v[0].x==fx && v[0].y==fy){
      score=score+1;
      sco.textContent="Score : "+ score;
      cr();
    }
    else{
      // remove the old last box:
      v.pop();
    }
    
}

// clear the old boxes:
function clear(){
    cont.fillStyle="#212121";
    // how the color spread:
    // fillRect(xstart,ystart,width,height);
    cont.fillRect(0,0,500,500);
}

// to run the snake:
function speed(){
  if(act && !pau){
    setTimeout(()=>call(),200);
  }
  else if(!act){
    clear();
    cont.fillStyle="red";
    cont.textAlign="center";
    cont.font="bold 50px serif"
    cont.fillText("This Is The End!",500/2,500/2);
  }
}
//call:
function call(){
    clear();
    dis();
    move();
    snake();
    check();
    speed();
}

// for direction:
function key(event){
  // if the key event happen , game starts:
  if(!st){
    st=true;
    speed();
  }
  // check for space:
  if(event.keyCode==32){
    console.log("clicked");
    if(pau){
      pau=false;
      speed();
    }
    else{
      pau=true;
    }
  }
  // keycode : 37 = left , 38 = up , 39 = right , 40 = down:
  let left=37;
  let up=38;
  let right=39;
  let down=40;

  switch(true){
    // left key press and not go to right:
    case(event.keyCode==left && xv!=u):
        xv=-u;
        yv=0;
        break;
    // up key press and not go to down:
    case(event.keyCode==up && yv!=u):
        xv=0;
        yv=-u;
        break;
    // right key press and not go to left:
    case(event.keyCode==right && xv!=-u):
        xv=u;
        yv=0;
        break;
    // down key press and not go to up:
    case(event.keyCode==down && yv!=-u):
        yv=u;
        xv=0;
        break;
  }

}

// game over:
function check(){
  // if(v[0].x<0 || v[0].x>=500 || v[0].y<0 || v[0].y>=500){
  //   act=false;
  // }
  switch(true){
        case(v[0].x<0):
        case(v[0].x>=500):
        case(v[0].y<0):
        case(v[0].y>=500):
            act=false;
            break;
    }
}