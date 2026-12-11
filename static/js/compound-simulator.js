let chart = null;

function calculate() {
  const principal = Number(document.getElementById("principal").value);
  const rate = Number(document.getElementById("rate").value) / 100;
  const years = Number(document.getElementById("years").value);

  const labels = [];
  const principalData = [];
  const simpleData = [];
  const compoundData = [];

  for (let year = 0; year <= years; year++) {
    // 単利：元本に対してのみ利息がつく
    const simpleTotal = principal * (1 + rate * year);

    // 複利：利息も次の期間の元本に含める
    const compoundTotal = principal * Math.pow(1 + rate, year);

    labels.push(`${year}年`);
    principalData.push(principal);
    simpleData.push(simpleTotal);
    compoundData.push(compoundTotal);
  }

  const simpleFinal = simpleData[years];
  const compoundFinal = compoundData[years];

  document.getElementById("result").textContent =
    `単利：${Math.round(simpleFinal).toLocaleString()}円 / ` +
    `複利：${Math.round(compoundFinal).toLocaleString()}円 / ` +
    `差額：${Math.round(compoundFinal - simpleFinal).toLocaleString()}円`;

  if (chart) {
    chart.destroy();
  }

  const ctx = document.getElementById("compoundChart").getContext("2d");

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "元本",
          data: principalData,
        },
        {
          label: "単利",
          data: simpleData,
        },
        {
          label: "複利",
          data: compoundData,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

document.getElementById("calculate").addEventListener("click", calculate);

calculate();
