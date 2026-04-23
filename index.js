const express = require('express');
const app = express();

app.use(express.json());

const messages = {
  confiance: [
    "{nom}, tu es capable de choses que tu n'imagines même pas encore.",
    "{nom}, ta valeur ne dépend pas de l'avis des autres.",
    "{nom}, tu as tout ce qu'il faut en toi.",
    "{nom}, tu n'as pas besoin de la validation de quelqu'un pour savoir qui tu es.",
    "{nom}, ta voix mérite d'être entendue.",
    "{nom}, tu es plus fort(e) que tu ne le penses.",
    "{nom}, chaque doute que tu surmontes te rend plus solide.",
    "{nom}, tu n'as pas à tout prouver. Tu existes, c'est déjà bien.",
    "{nom}, la confiance se construit un jour à la fois. Tu y es.",
    "{nom}, tu as déjà impressionné des gens sans même le savoir.",
    "{nom}, ce que tu ressens compte. Ce que tu penses compte.",
    "{nom}, tu n'es pas en retard. Tu es à ton rythme.",
    "{nom}, tu mérites de prendre de la place dans cette vie.",
    "{nom}, ton instinct est fiable. Fais-lui confiance.",
    "{nom}, tu as une façon unique de voir le monde. C'est une force.",
    "{nom}, les gens qui te connaissent vraiment te respectent profondément.",
    "{nom}, tu n'as pas besoin d'être parfait(e) pour être extraordinaire.",
    "{nom}, tu portes une lumière que tu ne vois pas encore.",
    "{nom}, tes erreurs passées ne définissent pas qui tu es aujourd'hui.",
    "{nom}, tu as le droit de changer d'avis. C'est signe d'intelligence.",
    "{nom}, tu inspires des gens sans forcément t'en rendre compte.",
    "{nom}, ta sensibilité est une richesse, pas une faiblesse.",
    "{nom}, tu es digne d'amour exactement comme tu es.",
    "{nom}, tu as traversé des choses qui auraient brisé d'autres. Tu es là.",
    "{nom}, le simple fait que tu essaies dit beaucoup de qui tu es.",
    "{nom}, tu n'as pas à correspondre à l'image que les autres ont de toi.",
    "{nom}, tu grandis, même dans les moments où tu te sens immobile.",
    "{nom}, ta présence dans la vie des autres fait une vraie différence.",
    "{nom}, tu as une résilience que tu sous-estimes complètement.",
    "{nom}, ce qui te rend différent(e) est précisément ce qui te rend précieux(se).",
    "{nom}, tu n'as pas besoin d'être courageux(se) tout le temps. Juste aujourd'hui.",
    "{nom}, tu as le droit d'être fier(e) de toi, même pour les petites choses.",
    "{nom}, chaque version de toi a fait de son mieux. Respecte ça.",
    "{nom}, tu vaux bien plus que ce que tu te permets de croire.",
    "{nom}, ton histoire n'est pas finie. Le meilleur chapitre reste à écrire.",
    "{nom}, tu es capable de prendre des décisions justes pour toi.",
    "{nom}, tu n'as pas à tout comprendre pour avancer.",
    "{nom}, ce que tu as construit jusqu'ici est réel et ça compte.",
    "{nom}, tu es exactement la personne dont certains ont besoin dans leur vie.",
    "{nom}, bonne nouvelle : tu es déjà suffisant(e)."
  ],
  motivation: [
    "{nom}, chaque petit pas compte. Tu avances.",
    "{nom}, tu as déjà surmonté des choses difficiles. Tu peux encore.",
    "{nom}, aujourd'hui est une nouvelle chance.",
    "{nom}, le seul moyen d'échouer c'est de ne pas essayer. Toi, tu essaies.",
    "{nom}, l'énergie que tu mets aujourd'hui se verra demain.",
    "{nom}, tu n'as pas à tout faire. Juste une chose. Maintenant.",
    "{nom}, chaque effort invisible aujourd'hui devient visible demain.",
    "{nom}, tu es en train de construire quelque chose. Continue.",
    "{nom}, les jours difficiles forment les personnes solides.",
    "{nom}, ta discipline d'aujourd'hui est ta liberté de demain.",
    "{nom}, recommencer n'est pas échouer. C'est refuser d'abandonner.",
    "{nom}, tu n'as pas besoin de motivation. Tu as besoin de commencer.",
    "{nom}, dans dix ans tu seras content(e) d'avoir commencé aujourd'hui.",
    "{nom}, le progrès n'est pas toujours visible, mais il est réel.",
    "{nom}, tu as déjà fait des choses qui te semblaient impossibles avant.",
    "{nom}, un mauvais jour ne fait pas une mauvaise vie.",
    "{nom}, l'action, même imparfaite, vaut mieux que l'attente parfaite.",
    "{nom}, tu n'as pas à tout avoir compris pour bouger.",
    "{nom}, chaque jour où tu tiens est une victoire.",
    "{nom}, la fatigue que tu ressens prouve que tu t'es battu(e).",
    "{nom}, tu es plus près du but que tu ne le crois.",
    "{nom}, les obstacles ne sont pas là pour t'arrêter. Ils sont là pour te montrer ta force.",
    "{nom}, quelqu'un quelque part rêve d'avoir ta vie. Honore ça.",
    "{nom}, tu n'as qu'un seul concurrent : la version d'hier de toi-même.",
    "{nom}, même lent, tu avances. C'est tout ce qui compte.",
    "{nom}, les grandes choses commencent par un simple oui à soi-même.",
    "{nom}, tu as la capacité de transformer cette journée.",
    "{nom}, ce qui te coûte aujourd'hui te rapportera demain.",
    "{nom}, tu n'attends pas que ça soit facile. Tu fais quand même. C'est ça la force.",
    "{nom}, chaque matin est une page blanche. Écris quelque chose qui te ressemble.",
    "{nom}, tu n'as pas besoin de voir tout l'escalier. Juste la prochaine marche.",
    "{nom}, le courage c'est avoir peur et faire quand même. Tu connais.",
    "{nom}, tu es capable de bien plus que ce que ta peur te dit.",
    "{nom}, chaque décision courageuse que tu prends change ta trajectoire.",
    "{nom}, le temps passe de toute façon. Autant l'utiliser pour toi.",
    "{nom}, tu n'es pas bloqué(e). Tu es en train de prendre de l'élan.",
    "{nom}, ce que tu veux mérite que tu te battes pour l'obtenir.",
    "{nom}, aujourd'hui tu peux faire une chose qui changera tout.",
    "{nom}, tu as choisi de te lever. C'est déjà une victoire.",
    "{nom}, bonne nouvelle : tu recommences. Et c'est exactement ce qu'il fallait faire."
  ],
  amour: [
    "{nom}, tu mérites tout le bien qui t'arrive.",
    "{nom}, prends soin de toi comme tu prends soin des autres.",
    "{nom}, tu es aimé(e) plus que tu ne le crois.",
    "{nom}, tu mérites une amour qui ne te fait pas douter de toi.",
    "{nom}, être doux(ce) avec toi-même n'est pas une faiblesse. C'est une sagesse.",
    "{nom}, tu as le droit de te reposer sans te justifier.",
    "{nom}, tu n'as pas à mériter l'amour. Tu y as droit par nature.",
    "{nom}, quelqu'un pense à toi en ce moment avec tendresse.",
    "{nom}, tu donnes beaucoup aux autres. N'oublie pas de te donner à toi aussi.",
    "{nom}, tu mérites des relations qui te font du bien, pas qui te vident.",
    "{nom}, ton cœur est grand. Garde-en une part pour toi.",
    "{nom}, tu es quelqu'un de précieux dans la vie de ceux qui t'entourent.",
    "{nom}, aimer c'est aussi s'aimer soi-même. Tu apprends. C'est bien.",
    "{nom}, tu n'as pas à te rétrécir pour que les autres se sentent grands.",
    "{nom}, tu mérites quelqu'un qui te choisit chaque jour.",
    "{nom}, la façon dont tu aimes les autres dit tout de ta beauté intérieure.",
    "{nom}, tu as le droit de poser des limites. C'est de l'amour-propre.",
    "{nom}, tu n'es pas trop intense. Tu es entier(e). C'est rare.",
    "{nom}, les gens qui t'aiment vraiment t'aiment avec tes défauts.",
    "{nom}, tu mérites une paix intérieure que rien ne peut te retirer.",
    "{nom}, recevoir de l'amour est aussi important que d'en donner.",
    "{nom}, tu n'as pas à porter les douleurs des autres à leur place.",
    "{nom}, tu mérites d'être vu(e) et compris(e) pour qui tu es vraiment.",
    "{nom}, chaque fois que tu te parles avec bienveillance, tu guéris quelque chose.",
    "{nom}, tu es digne d'une vie douce.",
    "{nom}, ton bonheur compte autant que celui des autres.",
    "{nom}, tu as le droit d'exister pleinement, sans excuses.",
    "{nom}, tu mérites des matins calmes et des nuits sereines.",
    "{nom}, tu n'es pas un fardeau. Tu es une présence.",
    "{nom}, prendre du temps pour toi n'est pas égoïste. C'est nécessaire.",
    "{nom}, tu mérites d'être choisi(e), pas toléré(e).",
    "{nom}, la douceur que tu offres aux autres, tu te la mérites aussi.",
    "{nom}, ton âme est belle. Permets-toi de le voir.",
    "{nom}, tu mérites une amitié qui te ressource, pas qui t'épuise.",
    "{nom}, tu as le droit d'être heureux(se) sans raison particulière.",
    "{nom}, tu mérites d'être fier(e) de qui tu deviens.",
    "{nom}, tu n'as pas à tout porter seul(e). Laisser entrer les autres c'est du courage.",
    "{nom}, tu mérites une vie qui te ressemble vraiment.",
    "{nom}, l'amour que tu cherches dehors existe déjà en toi.",
    "{nom}, bonne nouvelle : tu mérites exactement ce dont tu rêves."
  ]
};

app.get('/message', (req, res) => {
  const nom = req.query.nom || 'Toi';
  const theme = req.query.theme || 'confiance';
  const liste = messages[theme] || messages.confiance;
  const message = liste[Math.floor(Math.random() * liste.length)].replace('{nom}', nom);
  res.json({ message });
});

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><meta charset="UTF-8"></head>
      <body style="font-family:sans-serif; display:flex; justify-content:center; align-items:center; height:100vh; background:#1a1a2e; margin:0;">
        <div style="text-align:center; color:white; padding:40px; max-width:500px; width:100%;">
          <h1 style="color:#e0aaff; font-size:2em;">Bonne Nouvelle</h1>

          <input id="nom" placeholder="Ton prénom" style="padding:12px; border-radius:20px; border:none; margin:10px; font-size:1em; text-align:center; width:200px;"/>

          <div style="margin:15px 0;">
            <button onclick="setTheme('confiance')" id="btn-confiance" style="background:#e0aaff; border:none; padding:10px 20px; border-radius:20px; margin:5px; cursor:pointer;">Confiance</button>
            <button onclick="setTheme('motivation')" id="btn-motivation" style="background:#444; color:white; border:none; padding:10px 20px; border-radius:20px; margin:5px; cursor:pointer;">Motivation</button>
            <button onclick="setTheme('amour')" id="btn-amour" style="background:#444; color:white; border:none; padding:10px 20px; border-radius:20px; margin:5px; cursor:pointer;">Amour de soi</button>
          </div>

          <div id="msg" style="font-size:1.4em; margin:30px 0; line-height:1.6; min-height:80px;"></div>

          <button onclick="getMsg()" style="background:#e0aaff; border:none; padding:15px 30px; border-radius:25px; font-size:1em; cursor:pointer;">
            Nouveau message
          </button>
        </div>
        <script>
          let theme = 'confiance';

          function setTheme(t) {
            theme = t;
            document.querySelectorAll('button[id^=btn]').forEach(b => b.style.background = '#444');
            document.querySelectorAll('button[id^=btn]').forEach(b => b.style.color = 'white');
            document.getElementById('btn-' + t).style.background = '#e0aaff';
            document.getElementById('btn-' + t).style.color = 'black';
            getMsg();
          }

          async function getMsg() {
            const nom = document.getElementById('nom').value || 'Toi';
            const r = await fetch('/message?nom=' + encodeURIComponent(nom) + '&theme=' + theme);
            const d = await r.json();
            document.getElementById('msg').innerText = d.message;
          }

          getMsg();
        </script>
      </body>
    </html>
  `);
});

app.listen(3000, () => console.log('Bonne Nouvelle tourne sur http://localhost:3000'));