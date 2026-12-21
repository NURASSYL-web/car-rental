async function loadCars() {
    const res = await fetch("cars");
    const cars = await res.json();

    document.getElementById("cars").innerHTML=
    cars.map(c => `
        <div class="card">
        <h3>${c.name}</h3>
        <p>${c.type}</p>
        <p>Cost: ${c.cost}</p>
        </div>`
    ).join("");
}

if (document.getElementById("cars")) loadCars();

async function addCars() {
    const res = await fetch("/cars", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: document.getElementById("name").value,
            type: document.getElementById("type").value,
            cost: Number(document.getElementById("cost").value)
        })
    });
    alert(res.ok ? "Added" : "Error");
}

