// Constante para a média mínima de aprovação
const MEDIA_MINIMA = 6.0;

function calcularMedia() {
    // 1. Obter os valores das notas do HTML e converter para float
    const n1 = parseFloat(document.getElementById('n1').value);
    const n2 = parseFloat(document.getElementById('n2').value);
    const n3 = parseFloat(document.getElementById('n3').value);
    const n4 = parseFloat(document.getElementById('n4').value);
    
    const resultadoDiv = document.getElementById('resultado');

    // 2. Validação básica para garantir que todas as notas foram preenchidas
    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4)) {
        resultadoDiv.className = 'resultado reprovado'; // Usa a classe de erro
        resultadoDiv.innerHTML = "⚠️ Por favor, preencha todas as 4 notas bimestrais.";
        return; // Sai da função
    }

    // 3. Cálculo da Média Anual (Média Aritmética Simples)
    // Ma = (N1 + N2 + N3 + N4) / 4
    const somaNotas = n1 + n2 + n3 + n4;
    const mediaAnual = somaNotas / 4;
    
    // Arredonda a média para duas casas decimais
    const mediaFormatada = mediaAnual.toFixed(2);
    
    let statusTexto = '';
    let statusClasse = '';
    
    // 4. Verificação da Condição de Aprovação
    if (mediaAnual >= MEDIA_MINIMA) {
        statusTexto = "APROVADO! 🎉";
        statusClasse = 'aprovado';
    } else {
        // Cálculo de quanto o aluno precisaria de soma total para passar: (4 * 6.0)
        const totalNecessario = 4 * MEDIA_MINIMA;
        const pontosFaltantes = (totalNecessario - somaNotas).toFixed(2);
        
        statusTexto = `REPROVADO. 🙁 Faltou ${pontosFaltantes} pontos na soma total.`;
        statusClasse = 'reprovado';
    }
    
    // 5. Exibir os resultados no HTML
    resultadoDiv.className = `resultado ${statusClasse}`;
    resultadoDiv.innerHTML = `
        <p>Média Anual: <strong>${mediaFormatada}</strong></p>
        <p>Status: <span class="status-texto">${statusTexto}</span></p>
    `;
}