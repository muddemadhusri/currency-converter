// Currency code → Country name mapping
const currencyCountries = {
  USD: "United States",
  INR: "India",
  EUR: "Eurozone",
  GBP: "United Kingdom",
  JPY: "Japan",
  AUD: "Australia",
  CAD: "Canada",
  CNY: "China",
  AED: "United Arab Emirates",
  SAR: "Saudi Arabia",
  SGD: "Singapore",
  KRW: "South Korea",
  CHF: "Switzerland",
  ZAR: "South Africa",
  NZD: "New Zealand",
  MXN: "Mexico",
  BRL: "Brazil",
  RUB: "Russia"
};

async function convert() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const resultDiv = document.getElementById("result");

  if (!amount || amount <= 0) {
    resultDiv.innerText = "Please enter a valid amount";
    return;
  }

  try {
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${from}`
    );
    const data = await response.json();

    const converted = (amount * data.rates[to]).toFixed(2);

    resultDiv.innerText =
      `${amount} ${from} (${currencyCountries[from]}) = ` +
      `${converted} ${to} (${currencyCountries[to]})`;

  } catch (error) {
    resultDiv.innerText = "Error fetching exchange rates. Try again later.";
  }
}
