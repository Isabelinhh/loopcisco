let contacts = [
  {
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
  },
  {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
  },
  {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
  }
];

while (true) {
  let option = prompt(
    "Escolha uma opção:\n" +
    "primeiro\núltimo\ntodos\nnovo\nencerrar"
  );

  if (option === "primeiro") {
    let c = contacts[0];
    alert(`${c.name} / ${c.phone} / ${c.email}`);
  }

  else if (option === "último") {
    let c = contacts[contacts.length - 1];
    alert(`${c.name} / ${c.phone} / ${c.email}`);
  }

  else if (option === "todos") {
    let lista = "";

    for (let i = 0; i < contacts.length; i++) {
      let c = contacts[i];
      lista += `${i + 1}. ${c.name} / ${c.phone} / ${c.email}\n`;
    }

    alert(lista);
  }

  else if (option === "novo") {
    let name = prompt("Nome:");
    let phone = prompt("Telefone:");
    let email = prompt("Email:");

    contacts.push({ name, phone, email });

    alert("Contato adicionado!");
  }

  else if (option === "encerrar") {
    alert("Programa finalizado!");
    break;
  }

  else {
    alert("Opção inválida!");
  }
}