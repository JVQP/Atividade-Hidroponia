function sistema() {

    var texto1 = document.getElementById('sensores');

    if (texto1.style.display === 'none') {

        texto1.style.display = 'block';

        texto1.innerHTML = `<h2>A hidroponia é uma técnica de cultivo de plantas sem solo, 
        onde as raízes recebem uma solução nutritiva balanceada que contém água e 
        todos os nutrientes essenciais ao desenvolvimento da planta.
        </h2>
`;

    } else {
        texto1.style.display = 'none';
    }

}