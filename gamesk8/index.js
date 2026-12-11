//sprites player
const playerSprite=new Image()
playerSprite.src='./sprites_files/ska82.png'

const playerSpriteJump=new Image()
playerSpriteJump.src='./sprites_files/ska82jumpSpr.png'

//sprites background
const floorSprite=new Image()
floorSprite.src='./sprites_files/floor.png'

const boxSprite=new Image()
boxSprite.src='./sprites_files/caixa.png'

const citySprite=new Image()
citySprite.src='./sprites_files/background.png'

//initialization
const canvas=document.querySelector('canvas')
//contexto
const ctx=canvas.getContext('2d')

ctx.imageSmoothingEnabled=false


function collide(a,b){
    const aY=a.y+a.height
    const bY=b.y
    if (aY>=bY){
        return true
    }
    return false
}

const player={
    larg: 50,
    height: 120,
    x: 10,
    y: canvas.height -50 -110,
    velocity: 0,
    gravity:0.35,
    pulo:9,
    quantPulos:0,
    spritesPlayer:[playerSprite, playerSpriteJump],
    spriteAt:playerSprite,
    //conceito
    changeSprite(n){
        this.spriteAt=this.spritesPlayer[n]
    },
    jump(){
        console.log('pulo')
        if (player.quantPulos<2){
            player.velocity=-player.pulo
            player.quantPulos++
            //abstracao TOCHANGE
            player.changeSprite(1)
        }
    },
    atualiza(){
        player.velocity=player.velocity+player.gravity
        player.y=player.y+player.velocity
        if (collide(player, floor)){
            //console.log('true')
            player.y=floor.y-player.height
            player.velocity=0
            player.quantPulos=0
            //abstracao TOCHANGE
            player.changeSprite(0)
        }
    },
    draw(){
        ctx.drawImage(
        this.spriteAt,
        //player.spriteX, player.spriteY, //sprite x and sprite y
        //player.larg, player.height, // recorte da imagem
        this.x, this.y,
        this.larg, this.height , //tamanho da imagem
        )
    }
}

let frameCount=0

const boxOBJ={
    larg: 40,
    height: 40,
    x: 50,
    y: 510,
    velocity:2,
    spawnIN:88,
    pares:[],

    collidewithPlayer(par){
        const largura=player.larg-30
        const playerfeet=player.height+player.y
        const leftBox=par.x+par.distance //+par.r
        if (player.x+largura>=leftBox)
        {
            if (player.x+20>=leftBox+boxOBJ.larg){
                console.log('nao collidindo')
                return false
            }
            if (playerfeet>=boxOBJ.y){
                console.log('colidiu o pe')
                return true
                }
            
            //console.log('colidiu')
   
        }
        return false
    },
    //move o obstaculo para a esquerda e dps realoca ele
    atualiza(){
        //boxOBJ.x-=boxOBJ.velocity
        const intervalo = Math.max(55, 100 - (boxOBJ.velocity - 2) * 10)
        const foreachFPS = frameCount % Math.floor(intervalo) === 0
        //const foreachFPS=frameCount%boxOBJ.spawnIN===0

        if (foreachFPS){
            boxOBJ.pares.push({
                x: canvas.width,
                //r: 500+Math.random()*800,
                distance:Math.max(130,300-boxOBJ.velocity*30)+Math.random()*50 //200+Math.random()*100,
            },)
        }

        boxOBJ.pares.forEach(function(par){
            par.x-=boxOBJ.velocity

            if(boxOBJ.collidewithPlayer(par)){
                console.log('you died')
                mudarTela(Telas.GAMEOVER)
            }

        })
        boxOBJ.pares.forEach(function(par){
            if (par.x+boxOBJ.larg<-500){
                boxOBJ.pares.shift()
            }
        })
    },
    draw(){
        boxOBJ.pares.forEach(function(par){
            const xrandom=par.distance //par.r
            const box1x=par.x+xrandom
            //primeira caixa
            ctx.drawImage(
                boxSprite,
                box1x, boxOBJ.y,
                40, 40
            )
            //segunda caixa
           //const box2x=box1x+xrandom
            //ctx.drawImage(
                //boxSprite,
                //box2x, boxOBJ.y,
                //40, 40
            //)
        })

    }
}

const floor={
    x: 0,
    y: canvas.height-50,
    height:50,
    velocity:2, // canvas.height-112 553
    atualiza(){
        floor.x-=floor.velocity
        if (floor.x<=-100){
            floor.x=0
        }
    },
    draw(){
        for (let x=floor.x; x<canvas.width; x+=100){
            ctx.drawImage(
                floorSprite,
                x,
                floor.y,
                100,
                50
            )
        } for (let x=floor.x-100; x>=0; x-=100){
           ctx.drawImage(
            floorSprite,
            x,
            floor.y,
            100,
            50
            ) 
        }
    }
}

const city={
    x:0,
    y:canvas.height-250,
    height:50,
    length:100,
    velocity:3,
    atualiza(){
        city.x-=city.velocity
        if (city.x<=-400){
            city.x=0
        }
    },
    draw(){
        for (let x=city.x; x<canvas.width; x+=400){
            ctx.drawImage(
                citySprite,
                x,
                city.y,
                400,
                200
            )
        } for (let x=city.x-400; x>=0; x-=400){
            ctx.drawImage(
                citySprite,
                x,
                city.y,
                400,
                200
            )
        }
    }
}

function createScore(){
    const placar={
        pont:0,
        draw(){
            ctx.font='40px "Tiny5 Duo"'
            ctx.textAlign='right'
            ctx.fillStyle='black'
            ctx.fillText(`${placar.pont}`, 100, 90)
        },
        atualiza(){
            
            const foreachFPS=frameCount%25===0
            if (foreachFPS){
                placar.pont+=1
            }

        }
    }
    return placar
}

let telaAtiva={}

function mudarTela(novatela){
    telaAtiva=novatela
}
const Telas={
    GAMEOVER:{
        draw(){
            ctx.fillStyle='#d8e6f6'
            ctx.fillRect(0,0, canvas.width, canvas.height)
            ctx.fillStyle='#000000'
            ctx.font='50px "Tiny5 Duo"'
            ctx.textAlign='center'
            ctx.fillText('GAMEOVER', canvas.width/2, canvas.height/2)
            ctx.font='20px "Tiny5 Duo"'
            ctx.textAlign='center'
            ctx.fillText('press space to start again', canvas.width/2, 400)
        },
        atualiza(){},
        press(){
            resetGame()
        }
    },
    JOGO:{
        placar:createScore(),
        draw(){
            ctx.fillStyle='#6eb3fe'
            ctx.fillRect(0,0, canvas.width, canvas.height)
            city.draw()
            boxOBJ.draw()
            floor.draw()
            player.draw()
            this.placar.draw()
        },
        press(){
            player.jump()
        },
        atualiza(){
            player.atualiza()
            floor.atualiza()
            boxOBJ.atualiza()
            city.atualiza()
            this.placar.atualiza()
        }
    }
}

function resetGame(){
    player.x=10
    player.y=canvas.height-50-110
    player.velocity=0
    player.quantPulos=0

    boxOBJ.pares=[]
    boxOBJ.x=50
    boxOBJ.velocity=2

    floor.x=0
    floor.velocity=2
    city.velocity=3
    frameCount=0
    Telas.JOGO.placar.pont=0
    mudarTela(Telas.JOGO)
}

function listenKeys(){
    document.addEventListener('keydown', pegaTecla)
    document.addEventListener('touchstart', function(e) {
        if (telaAtiva == Telas.JOGO) {
            e.preventDefault();
            player.jump();
        }

        if (telaAtiva == Telas.GAMEOVER) {
            e.preventDefault();
            telaAtiva.press();
        }
    }, { passive: false });
}

function pegaTecla(event){
    var tecla=event.keyCode
    if (telaAtiva==Telas.JOGO){
        if (tecla==32){
            player.jump()
        }
    }

    if (telaAtiva==Telas.GAMEOVER){
        if (tecla==32){
            telaAtiva.press()
        }
    }

}

function changeVel(x, y){
    const foreachFPS=frameCount%700===0
    if (foreachFPS){
        x[y]+=1
    }
}

function mainloop(){
    frameCount++
    changeVel(boxOBJ, 'velocity')
    changeVel(floor, 'velocity')
    changeVel(city, 'velocity')
    ctx.clearRect(0,0, canvas.width, canvas.height)
    telaAtiva.atualiza()
    telaAtiva.draw()
    //boxOBJ.draw()
    //floor.draw()
    //player.draw()

    //player.atualiza()
    requestAnimationFrame(mainloop)
}

listenKeys()
mudarTela(Telas.JOGO)
mainloop()