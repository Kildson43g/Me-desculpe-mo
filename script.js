
const message = document.getElementById("message");
const heart = document.getElementById("heart");
const doors = document.querySelectorAll(".door");
const screenContent = document.querySelector(".screen-content");

let typingId = 0;

// CARTINHA

const apology = `Meu amor, queria te pedir desculpas pelo que aconteceu ontem. Eu sei que errei em colocar uma partida na frente de um momento em que vc precisava de mim. Na hora eu não sabia que vc tinha discutido com sua mãe, mas isso não muda o fato de que eu poderia ter feito diferente.

Fico mal de pensar que vc talvez tenha precisado de mim e eu não estava lá. Não quero que vc sinta que não pode contar cmg, muito menos que precise deixar de me chamar por medo de eu não ir. Eu quero ser alguém que vc possa contar, tanto nos momentos bons quanto nos dias difíceis. Sei que só falar não adianta, então quero demonstrar isso nas minhas atitudes também. Me desculpa, meu amor. ❤️`;

// DESENHOS

const drawings = [

`       .-""""-.
      /  /\\_/\\  \\
     |  ( o.o )  |
     |   > ^ <   |
      \\  _____  /
       '._   _.'
          | |
       ___| |___
      /   |♥|   \\
     /____|_|____\\
         /   \\
        /_____\

      HELLO KITTY`,

`              .-.
           .-'   '-.
          /  .---.  \\
         |  /     \\  |
          \\ \\     / /
           '.___.'
              |
         \\    |    /
          \\   |   /
           \\  |  /
            \\ | /
             \\|/
              |
             / \\
            /___\\
           /_____\\
             | |
          ___| |___

          UMA ROSA`,

`    ʕ•ᴥ•ʔ       ʕ•ᴥ•ʔ
     /|\\         /|\\
    / | \\       / | \\
      / \\       / \\
       |    ♥    |
       |         |
      /           \\
     /_____________\\

       JUNTINHOS`
];

// FUNDO ESTRELADO

const stars = document.getElementById("stars");

for (let i = 0; i < 55; i++) {

    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "." : "*";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.fontSize = (Math.random() * 8 + 5) + "px";

    stars.appendChild(star);
}

// ANIMAÇÃO DOS DESENHOS

function drawArtwork(text, index) {

    typingId++;
    const currentId = typingId;

    screenContent.classList.add("art-mode");
    message.classList.remove("letter");

    message.textContent = "";
    heart.textContent = "";
    heart.className = "heart-art art-" + index;

    let position = 0;

    function write() {

        if (currentId !== typingId) return;

        if (position < text.length) {

            heart.textContent += text[position];
            position++;

            setTimeout(write, 18);
        }
    }

    write();
}

// ANIMAÇÃO DA CARTINHA

function typeLetter(text) {

    typingId++;
    const currentId = typingId;

    screenContent.classList.remove("art-mode");

    heart.textContent = "";
    message.classList.add("letter");
    message.textContent = "";

    let position = 0;

    function write() {

        if (currentId !== typingId) return;

        if (position < text.length) {

            message.textContent += text[position];
            position++;

            const character = text[position - 1];

            const delay = character === "\n" ? 110 : 24;

            setTimeout(write, delay);
        }
    }

    write();
}

// CLIQUES NOS QUATRO ESPAÇOS

doors.forEach((door) => {

    door.addEventListener("click", () => {

        const index = Number(door.dataset.index);

        doors.forEach(item => {
            item.classList.remove("active");
        });

        door.classList.add("active");

        if (index === 3) {

            typeLetter(apology);

        } else {

            drawArtwork(drawings[index], index);

        }

        if (window.innerWidth < 600) {

            document.querySelector(".screen").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });

});
