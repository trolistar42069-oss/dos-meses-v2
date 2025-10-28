window.addEventListener('DOMContentLoaded', function() {
  var doc = document,
      flower = doc.querySelector('.flower'),
      maxParts = 20,
      maxPetals = 6,
      partsFontStep = 25 / maxParts;

  // ----------------- CREAR FLOR -----------------
  createFlower();
  animateFlowerColors(); // animación de colores

  function createFlower() {
    var angle = 360 / maxPetals;
    for (var i = 0; i < maxPetals; i++) {
      var petal = createPetal(),
          currAngle = angle * i + 'deg',
          transform = 'transform: rotateY(' + currAngle + ') rotateX(-30deg) translateZ(9vmin)';
      petal.setAttribute('style', transform);
      flower.appendChild(petal);
    }
  }

  function createPetal() {
    var box = createBox(null, 0),
        petal = doc.createElement('div');
    petal.classList.add('petal');
    for (var i = 1; i <= maxParts; i++) {
      box = createBox(box, i);
    }
    petal.appendChild(box);
    return petal;
  }

  function createBox(box, pos) {
    var fontSize = partsFontStep * (maxParts - pos) + 'vmin',
        half = maxParts / 2,
        bright = '50';
    if (pos < half + 1) fontSize = partsFontStep * pos + 'vmin';
    else bright = 10 + 40 / half * (maxParts - pos);

    // Colores románticos
    var baseHue = 320, // morado
        hueVariation = 40,
        saturation = 70 + (20 * pos / maxParts),
        color = 'hsl(' + (baseHue + (hueVariation * pos / maxParts)) + ', ' + saturation + '%, ' + bright + '%)';

    var newShape = doc.createElement('div');
    newShape.classList.add('shape');

    var newBox = doc.createElement('div');
    newBox.classList.add('box');
    newBox.setAttribute('style', 'color: ' + color + '; font-size: ' + fontSize);
    if (box) newBox.appendChild(box);
    newBox.appendChild(newShape);

    return newBox;
  }

  // ----------------- ANIMACIÓN DE COLORES -----------------
  function animateFlowerColors() {
    const petals = document.querySelectorAll('.petal .box');
    let hueOffset = 0;
    function updateColors() {
      hueOffset += 1;
      petals.forEach((box) => {
        let currentColor = box.style.color;
        let match = currentColor.match(/hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/);
        if (match) {
          let baseHue = parseInt(match[1]);
          let sat = match[2];
          let light = match[3];
          let newHue = (baseHue + hueOffset) % 360;
          box.style.color = `hsl(${newHue}, ${sat}%, ${light}%)`;
        }
      });
      requestAnimationFrame(updateColors);
    }
    updateColors();
  }

  // ----------------- GALAXIA ROMÁNTICA -----------------
  function drawGalaxy() {
    var canvas = document.getElementById('galaxy-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    var stars = [], numStars = 120;
    for (var i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.7,
        dy: (Math.random() - 0.5) * 0.7,
        alpha: Math.random() * 0.5 + 0.5
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,105,180,0.9)'; // rosa romántico
        ctx.shadowColor = '#ff69b4';
        ctx.shadowBlur = 3;
        ctx.fill();
        ctx.restore();

        s.x += s.dx;
        s.y += s.dy;
        if (s.x < 0 || s.x > canvas.width) s.dx *= -1;
        if (s.y < 0 || s.y > canvas.height) s.dy *= -1;
      }
      requestAnimationFrame(animate);
    }
    animate();
  }
  drawGalaxy();

  // ----------------- CORAZONES FLOTANTES -----------------
  function floatingHearts() {
    for (let i = 0; i < 20; i++) {
      let heart = document.createElement('div');
      heart.textContent = '❤️';
      heart.style.position = 'absolute';
      heart.style.left = Math.random() * window.innerWidth + 'px';
      heart.style.top = window.innerHeight + 'px';
      heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
      heart.style.opacity = Math.random();
      document.body.appendChild(heart);

      let speed = Math.random() * 2 + 1;
      function animateHeart() {
        let top = parseFloat(heart.style.top);
        if (top > -50) {
          heart.style.top = (top - speed) + 'px';
          requestAnimationFrame(animateHeart);
        } else heart.remove();
      }
      animateHeart();
    }
  }
  setInterval(floatingHearts, 1500);

  // ----------------- BOTÓN INICIO -----------------
  var mainContent = document.getElementById('main-content');
  if (mainContent) mainContent.style.display = '';

  var startBtn = document.getElementById('start-btn');
  let btnText = 'Comencemos nuestro viaje ❤️'; // Más romántico
  startBtn.textContent = '';
  startBtn.disabled = true;
  let iBtn = 0;

  function typeBtn() {
    if (iBtn < btnText.length) {
      startBtn.textContent += btnText.charAt(iBtn);
      iBtn++;
      setTimeout(typeBtn, 90);
    } else {
      startBtn.disabled = false;
    }
  }
  typeBtn();

  // ----------------- MENSAJES -----------------
  const messages = [
    `Mi amor…

Hoy se cumplen dos meses desde que empezamos este camino juntos, y no puedo negar que han sido dos meses intensos, llenos de todo: risas, lágrimas, momentos hermosos, pero también momentos difíciles que nos han puesto a prueba. Y aun con todo eso, aquí seguimos, juntos, intentando, aprendiendo, amándonos a nuestra manera, pero siempre de pie.`,

    `Este segundo mes no ha sido fácil. Hemos tenido días en los que el cansancio, las dudas o las emociones nos ganan. Hemos discutido, nos hemos lastimado sin querer, y por momentos todo se ha sentido más pesado de lo que imaginamos. Pero incluso en medio de eso, nunca hemos dejado de estar. Nunca hemos dejado de buscar la manera de volver a encontrarnos, de mirarnos con cariño, de recordarnos que lo que sentimos sigue ahí.`,

    `Y eso para mí vale muchísimo. Porque no todos los amores sobreviven a los tropiezos, y el nuestro, a pesar de todo, sigue latiendo fuerte. Tal vez no somos perfectos, pero lo que tenemos es real. Y lo real duele, se enfrenta, se repara y se sigue construyendo.`,

    `Me hace feliz saber que en medio de todo, siempre hay más sonrisas que lágrimas, más momentos bonitos que tristes. Hemos aprendido a apoyarnos, a darnos fuerza, a seguir de la mano incluso cuando el mundo parece voltearse. Y eso me demuestra que lo nuestro tiene fondo, que hay algo muy verdadero que nos une.`,

    `Y ahora, con todo lo que viene, con este nuevo capítulo que la vida nos puso enfrente, siento que nuestro amor toma un sentido aún más grande. Vamos a ser papás… y aunque a veces da miedo pensar en todo lo que implica, también me llena de emoción y orgullo saber que será contigo. Porque a pesar de las tormentas, de los momentos duros, has estado a mi lado. Has sido mi apoyo, mi calma y mi compañía en todo.`,

    `Eres esa persona que, incluso cuando todo se complica, sigue ahí, firme, sin soltarme. Estás conmigo en las buenas y en las malas, y eso es algo que no todos pueden decir. Ver cómo enfrentas las cosas, cómo te mantienes fuerte, cómo me acompañas… me hace admirarte más cada día.`,

    `Hoy solo quiero decirte gracias. Gracias por seguir aquí, por no rendirte cuando las cosas se pusieron difíciles, por darme tu cariño incluso cuando yo no lo hacía fácil. Gracias por ser parte de mi vida, por ser mi hogar en medio del caos, por estar al pie del cañón conmigo.`,

    `Dos meses pueden parecer poco, pero para mí han significado muchísimo. Porque en este tiempo te he visto en todas tus versiones, y aun así, sigo eligiéndote. Sigo viendo en ti a la persona con la que quiero seguir creciendo, aprendiendo y enfrentando la vida.`,

    `Te amo con todo lo que soy. Por lo que hemos pasado, por lo que somos, y por lo que está por venir. ❤️`
  ];

  // ----------------- CONTENEDOR MENSAJE -----------------
  var wrapper = document.querySelector('.wrapper');
  var msg = document.querySelector('.flower-message');

  if (msg) {
    msg.style.display = 'none';
    msg.style.whiteSpace = 'pre-wrap';
    msg.style.wordWrap = 'break-word';
    msg.style.maxWidth = '90vw';
    msg.style.margin = '0 auto';
    msg.style.lineHeight = '1.6';
    msg.style.textAlign = 'center';
    msg.style.opacity = 1;
    msg.style.transition = 'opacity 1s ease';
  }

  // Ajustar tamaño de letra según pantalla
  function adjustFontSize() {
    if (!msg) return;
    let screenWidth = window.innerWidth;
    if (screenWidth <= 400) msg.style.fontSize = '0.9rem';
    else if (screenWidth <= 600) msg.style.fontSize = '1rem';
    else if (screenWidth <= 900) msg.style.fontSize = '1.1rem';
    else msg.style.fontSize = '1.2rem';
  }
  adjustFontSize();
  window.addEventListener('resize', adjustFontSize);

  // Centrar el botón
  var container = document.getElementById('start-btn-container');
  container.style.position = 'fixed';
  container.style.top = '50%';
  container.style.left = '50%';
  container.style.transform = 'translate(-50%,-50%)';
  container.style.zIndex = '100';

  // ----------------- CLICK DEL BOTÓN -----------------
  startBtn.addEventListener('click', function() {
    container.style.display = 'none';
    wrapper.style.display = '';
    msg.style.display = 'block';
    msg.style.opacity = 1;

    var music = document.getElementById('bg-music');
    if (music) {
      music.currentTime = 0;
      var playPromise = music.play();
      if (playPromise !== undefined) {
        playPromise.catch(function(error) {
          alert('No se pudo reproducir la música. Verifica el archivo o permisos del navegador.');
        });
      }
    }

    let current = 0;

    function typeText(element, text, cb) {
      element.style.opacity = 1;
      element.textContent = '';
      let i = 0;
      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, 80); // velocidad typing
        } else {
          setTimeout(() => {
            element.style.opacity = 0; // fade out
            setTimeout(cb, 1800); // espera antes del siguiente párrafo
          }, 5000); // tiempo visible del párrafo
        }
      }
      type();
    }

    function showNext() {
      if (current < messages.length) {
        typeText(msg, messages[current], function() {
          current++;
          showNext();
        });
      }
    }

    showNext();
  });
});
