const grafico = document.getElementById('meuGrafico');

new Chart(grafico, {
    type: 'pie',

    data: {
        labels: ['Alimentação', 'Transporte', 'Lazer'],

        datasets: [{
            data: [300, 150, 100],
            backgroundColor: [
                '#8B5CF6',
                '#38BDF8',
                '#34D399'
            ]
        }]
    }
});