var juego = new Phaser.Game(370, 900, Phaser.CANVAS, "bloque_juego");
var fondoJuego;
var personaje;
var teclaDerecha;
var teclaIzquierda;
var enemigos;
var balas;
var tiempoBala = 0;

const sonidoDisparo = new Audio('assets/audio/disparo.mp3')
const sonidoExplosion = new Audio('assets/audio/explosion.mp3')

var estadoPrincipal = {
  preload: function () {
    juego.load.image("fondo2", "assets/img/escenario.png");
    juego.load.spritesheet("animacion", "assets/img/personajes.png", 100, 100);
    juego.load.spritesheet("enemigo", "assets/img/enemigo1.png", 48, 48);
    juego.load.image("laser", "assets/img/laser.png");
  },

  create: function () {
    fondoJuego = juego.add.tileSprite(0, 0, 370, 900, "fondo2");

    personaje = juego.add.sprite(200, 665, "animacion");
    personaje.animations.add("movimiento", [0, 1, 2, 3, 4, 5], 10, true);
    juego.physics.arcade.enable(personaje);
    botonDisparo = juego.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR);

    balas = juego.add.group();
    balas.enableBody = true;
    balas.physicsBodyType = Phaser.Physics.ARCADE;
    balas.createMultiple(20, "laser");
    balas.setAll("anchor.x", 0.5);
    balas.setAll("anchor.y", 1);
    balas.setAll("outOfBoundsKill", true);
    balas.setAll("checkWorldBounds", true);

    enemigos = juego.add.group();
    enemigos.enableBody = true;
    enemigos.physicsBodyType = Phaser.Physics.ARCADE;

    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        var enemig = enemigos.create(x * 50, y * 50, "enemigo");
        enemig.anchor.setTo(0.5);
      }
    }

    enemigos.x = 100;
    enemigos.y = 390;

    var animacion = juego.add
      .tween(enemigos)
      .to({ x: 200 }, 1000, Phaser.Easing.Linear.None, true, 0, 1000, true);

    teclaDerecha = juego.input.keyboard.addKey(Phaser.Keyboard.RIGHT);
    teclaIzquierda = juego.input.keyboard.addKey(Phaser.Keyboard.LEFT);
  },

  update: function () {
    fondoJuego.tilePosition.x -= 1;

    if (teclaDerecha.isDown) {
      personaje.x += 3;
      personaje.animations.play("movimiento");
    } else if (teclaIzquierda.isDown) {
      personaje.x -= 3;
      personaje.animations.play("movimiento");
    }

    if (botonDisparo.isDown) {
      if (juego.time.now > tiempoBala) {
        var bala = balas.getFirstExists(false);
        if (bala) {
          bala.reset(personaje.x + personaje.width / 2, personaje.y);
          bala.body.velocity.y = -300;
          tiempoBala = juego.time.now + 100;
          sonidoDisparo.play();
        }
      }
    }

    juego.physics.arcade.overlap(balas, enemigos, colision, null, this);
  },
};

function colision(bala, enemigo) {
  bala.kill();
  enemigo.kill();
  sonidoExplosion.play();
}

juego.state.add("principal", estadoPrincipal);
juego.state.start("principal");
