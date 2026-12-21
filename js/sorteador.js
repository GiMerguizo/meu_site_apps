document.addEventListener('DOMContentLoaded', () => {


    const botao = document.getElementById('botaoSortear');
    const saida = document.getElementById('areaResultado');
    const inputParticipantes = document.getElementById('participantes');
    const inputNomes = document.getElementById('textoEntrada');
    const inputDoces = document.getElementById('doces');
    const inputSalgados = document.getElementById('salgados');

    function shuffle(array) {
        let currentIndex = array.length, randomIndex;

        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;

            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }

        return array;
    }

    function lerQuantidade(input) {
        return input.value === '' ? null : parseInt(input.value, 10);
    }

    botao.addEventListener('click', () => {
        const nomes = inputNomes.value
            .split(/[,\n]/)
            .map(nome => nome.trim())
            .filter(nome => nome !== '');

        const qtdParticipantes = lerQuantidade(inputParticipantes);
        const qtdDoces = lerQuantidade(inputDoces) ?? 0;
        const qtdSalgados = lerQuantidade(inputSalgados) ?? 0;

        if (nomes.length === 0) {
            saida.textContent = 'Digite o nome dos participantes.';
            return;
        }
        if (qtdDoces < 0 || qtdSalgados < 0) {
            saida.textContent = 'As quantidades de pratos não podem ser negativas.';
            return;
        }

        if (qtdParticipantes !== null && qtdParticipantes !== nomes.length) {
            saida.textContent = `A quantidade de participantes (${qtdParticipantes}) não bate com os ${nomes.length} nomes digitados.`;
            return;
        }

        if (qtdDoces + qtdSalgados !== nomes.length) {
            saida.textContent = `O total de pratos (${qtdDoces + qtdSalgados}) precisa ser igual ao número de participantes (${nomes.length}).`;
            return;
        }

        const pratos = [
            ...Array(qtdDoces).fill('Doce'),
            ...Array(qtdSalgados).fill('Salgado')
        ];

        shuffle(pratos);
        saida.textContent = nomes
            .map((nome, i) => `${nome}: ${pratos[i]}`)
            .join('\n');
    });
});