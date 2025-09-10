// Função genérica da cifra
function cifra(texto, desloc, decifrar=false) {
    let res = "";
    for (let c of texto) {
        if (/[a-z]/i.test(c)) {
            let base = c === c.toUpperCase() ? 65 : 97;
            let codigo = c.charCodeAt(0) - base;
            let novo = (codigo + (decifrar ? -desloc : desloc) + 26) % 26;
            res += String.fromCharCode(base + novo);
        } else res += c;
    }
    return res;
}

// Botões
function cifrar() {
    let txt = document.getElementById("texto").value;
    let desloc = parseInt(document.getElementById("desloc").value);
    document.getElementById("saida").value = cifra(txt, desloc);
}

function decifrar() {
    let txt = document.getElementById("texto").value;
    let desloc = parseInt(document.getElementById("desloc").value);
    document.getElementById("saida").value = cifra(txt, desloc, true);
}
