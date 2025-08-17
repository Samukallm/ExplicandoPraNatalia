let cssAtivado = false;
let cliques = 0;

function ativaCss() {
    cliques++;

    if (!cssAtivado) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'style.css';
        document.head.appendChild(link);
        cssAtivado = true;
        document.getElementById('mensagem').innerText = 'CSS ativado!';
    } else {
        const link = document.querySelector('link[href="style.css"]');
        if (link) {
            link.remove();
        }
        cssAtivado = false;
        document.getElementById('mensagem').innerText = 'CSS desativado!';
    }

    if (cliques >= 5) {
        document.getElementById('mensagem').innerText = 'Você é muito linda Natália, com todo respeito mas você é linda demais... Por essa você não esperava, né?';
    }
}
